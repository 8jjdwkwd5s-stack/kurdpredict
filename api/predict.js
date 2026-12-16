const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-4-hydrogen";
const TIME_ZONE = "Asia/Baghdad";
const UPCOMING_STATUSES = new Set(["NS", "TBD"]);
const MAX_DAYS_AHEAD = 8;
const SUCCESS_CACHE_SECONDS = 6 * 3600;
const MEMORY_CACHE_MS = SUCCESS_CACHE_SECONDS * 1000;

const LANGUAGES = {
  ckb: "Central Kurdish (Sorani), written in Arabic script",
  kmr: "Northern Kurdish (Kurmanji), written in Latin script",
  ar: "Arabic",
  en: "English"
};

// Mirrors the league allowlist in index.html so the endpoint only spends
// Gemini calls on fixtures the app actually shows.
const ALLOWED_LEAGUES = [
  /^uefa champions league$/i,
  /^premier league$/i,
  /^(la liga|primera división)$/i,
  /^serie a$/i,
  /^bundesliga$/i,
  /^ligue 1$/i,
  /^(süper lig|super lig)$/i,
  /^pro league$/i,
  /^(copa del rey|fa cup|coppa italia|dfb pokal|uefa europa league)$/i
];

const memoryCache = new Map();
const inflight = new Map();

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    predictedScore: {
      type: "OBJECT",
      properties: {
        home: { type: "INTEGER" },
        away: { type: "INTEGER" }
      },
      required: ["home", "away"]
    },
    probabilities: {
      type: "OBJECT",
      properties: {
        home: { type: "INTEGER" },
        draw: { type: "INTEGER" },
        away: { type: "INTEGER" }
      },
      required: ["home", "draw", "away"]
    },
    over25: { type: "INTEGER" },
    btts: { type: "INTEGER" },
    confidence: { type: "INTEGER" },
    bestPick: { type: "STRING" },
    analysis: { type: "STRING" },
    keyFactors: { type: "ARRAY", items: { type: "STRING" } }
  },
  required: [
    "predictedScore",
    "probabilities",
    "over25",
    "btts",
    "confidence",
    "bestPick",
    "analysis",
    "keyFactors"
  ]
};

function footballClient() {
  const apiKey =
    process.env.API_FOOTBALL_KEY || process.env.FOOTBALL_API_KEY || process.env.RAPIDAPI_KEY || "";
  const useRapidApi = Boolean(
    process.env.RAPIDAPI_KEY && !process.env.API_FOOTBALL_KEY && !process.env.FOOTBALL_API_KEY
  );
  const baseUrl = useRapidApi
    ? "https://api-football-v1.p.rapidapi.com/v3"
    : "https://v3.football.api-sports.io";
  const headers = useRapidApi
    ? { "x-rapidapi-key": apiKey, "x-rapidapi-host": "api-football-v1.p.rapidapi.com" }
    : { "x-apisports-key": apiKey };

  return {
    apiKey,
    async get(path, params) {
      const qs = new URLSearchParams(params).toString();
      const res = await fetch(`${baseUrl}${path}?${qs}`, { headers });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data) {
        throw new HttpError(502, data?.message || `API-Football error (HTTP ${res.status})`);
      }
      if (data.errors && typeof data.errors === "object" && Object.keys(data.errors).length) {
        throw new HttpError(502, String(Object.values(data.errors)[0]));
      }
      return Array.isArray(data.response) ? data.response : [];
    }
  };
}

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const clampPct = (n) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
const clampGoals = (n) => Math.max(0, Math.min(9, Math.round(Number(n) || 0)));
const cleanText = (s, max) => String(s || "").replace(/\s+/g, " ").trim().slice(0, max);

function normalizeProbabilities(p) {
  const raw = [p?.home, p?.draw, p?.away].map((v) => Math.max(0, Number(v) || 0));
  const total = raw.reduce((a, b) => a + b, 0);
  if (!total) return { home: 34, draw: 33, away: 33 };
  const scaled = raw.map((v) => Math.round((v / total) * 100));
  scaled[0] += 100 - scaled.reduce((a, b) => a + b, 0);
  return { home: scaled[0], draw: scaled[1], away: scaled[2] };
}

function summarizeTeam(t) {
  if (!t) return null;
  return {
    name: t.name,
    last5: t.last_5
      ? {
          form: t.last_5.form,
          attack: t.last_5.att,
          defence: t.last_5.def,
          goalsFor: t.last_5.goals?.for?.total,
          goalsAgainst: t.last_5.goals?.against?.total
        }
      : null,
    season: t.league
      ? {
          form: t.league.form,
          played: t.league.fixtures?.played?.total,
          wins: t.league.fixtures?.wins?.total,
          draws: t.league.fixtures?.draws?.total,
          loses: t.league.fixtures?.loses?.total,
          goalsForAvg: t.league.goals?.for?.average?.total,
          goalsAgainstAvg: t.league.goals?.against?.average?.total,
          cleanSheets: t.league.clean_sheet?.total,
          failedToScore: t.league.failed_to_score?.total
        }
      : null
  };
}

function buildContext(fixture, insight) {
  const h2h = Array.isArray(insight?.h2h)
    ? insight.h2h.slice(0, 6).map((m) => ({
        date: String(m?.fixture?.date || "").slice(0, 10),
        home: m?.teams?.home?.name,
        away: m?.teams?.away?.name,
        score: `${m?.goals?.home ?? "?"}-${m?.goals?.away ?? "?"}`
      }))
    : [];

  return {
    competition: `${fixture.league?.name || ""} (${fixture.league?.country || ""})`,
    round: fixture.league?.round,
    kickoff: fixture.fixture?.date,
    venue: fixture.fixture?.venue?.name,
    home: fixture.teams?.home?.name,
    away: fixture.teams?.away?.name,
    providerModel: insight?.predictions
      ? {
          advice: insight.predictions.advice,
          percent: insight.predictions.percent,
          underOver: insight.predictions.under_over,
          expectedGoals: insight.predictions.goals
        }
      : null,
    comparison: insight?.comparison || null,
    homeTeam: summarizeTeam(insight?.teams?.home),
    awayTeam: summarizeTeam(insight?.teams?.away),
    headToHead: h2h
  };
}

async function askGemini(context, lang) {
  const language = LANGUAGES[lang];
  const prompt = [
    "You are a careful football analyst. Predict the outcome of the upcoming match described by the JSON data below.",
    "Base the prediction only on the supplied statistics; if data is missing, say so and lower your confidence.",
    "Probabilities are integer percentages; home + draw + away must equal 100. over25 is the chance of 3+ total goals, btts is the chance both teams score.",
    "confidence (0-100) reflects how strongly the data supports bestPick, not certainty of the result.",
    `Write bestPick (one short market, e.g. a 1X2, double chance, or goals line), analysis (3-4 sentences), and keyFactors (2-4 short items) in ${language}. Keep team names in their original spelling.`,
    "Never promise a guaranteed result.",
    "",
    "MATCH DATA:",
    JSON.stringify(context)
  ].join("\n");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA
        }
      })
    }
  );

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    console.error("[predict] Gemini error", res.status, data?.error?.message);
    throw new HttpError(502, "Gemini could not generate a prediction right now.");
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new HttpError(502, "Gemini returned an unreadable prediction.");
  }

  return {
    predictedScore: {
      home: clampGoals(parsed?.predictedScore?.home),
      away: clampGoals(parsed?.predictedScore?.away)
    },
    probabilities: normalizeProbabilities(parsed?.probabilities),
    over25: clampPct(parsed?.over25),
    btts: clampPct(parsed?.btts),
    confidence: clampPct(parsed?.confidence),
    bestPick: cleanText(parsed?.bestPick, 140),
    analysis: cleanText(parsed?.analysis, 1200),
    keyFactors: (Array.isArray(parsed?.keyFactors) ? parsed.keyFactors : [])
      .map((f) => cleanText(f, 160))
      .filter(Boolean)
      .slice(0, 4)
  };
}

async function generatePrediction(fixtureId, lang) {
  const football = footballClient();
  if (!football.apiKey) throw new HttpError(500, "API_FOOTBALL_KEY is not configured.");
  if (!process.env.GEMINI_API_KEY) throw new HttpError(500, "GEMINI_API_KEY is not configured.");

  const [fixtures, insights] = await Promise.all([
    football.get("/fixtures", { id: String(fixtureId), timezone: TIME_ZONE }),
    football.get("/predictions", { fixture: String(fixtureId) }).catch(() => [])
  ]);

  const fixture = fixtures[0];
  if (!fixture) throw new HttpError(404, "Fixture not found.");

  const leagueName = String(fixture.league?.name || "").trim();
  if (!ALLOWED_LEAGUES.some((re) => re.test(leagueName))) {
    throw new HttpError(422, "AI predictions are only available for supported leagues.");
  }

  const status = fixture.fixture?.status?.short;
  const kickoff = Date.parse(fixture.fixture?.date || "");
  if (!UPCOMING_STATUSES.has(status) || !Number.isFinite(kickoff) || kickoff <= Date.now()) {
    throw new HttpError(409, "AI predictions are only available before kickoff.");
  }
  if (kickoff - Date.now() > MAX_DAYS_AHEAD * 86400000) {
    throw new HttpError(422, "AI predictions open closer to kickoff.");
  }

  const prediction = await askGemini(buildContext(fixture, insights[0]), lang);

  return {
    fixtureId,
    lang,
    model: GEMINI_MODEL,
    generatedAt: new Date().toISOString(),
    kickoff: fixture.fixture?.date,
    home: fixture.teams?.home?.name,
    away: fixture.teams?.away?.name,
    league: leagueName,
    prediction
  };
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const rawId = typeof req.query?.fixture === "string" ? req.query.fixture.trim() : "";
  if (!/^\d{1,10}$/.test(rawId)) {
    return res.status(400).json({ error: "A numeric fixture id is required." });
  }
  const fixtureId = Number(rawId);
  const rawLang = typeof req.query?.lang === "string" ? req.query.lang.trim() : "";
  const lang = Object.hasOwn(LANGUAGES, rawLang) ? rawLang : "ckb";
  const cacheKey = `${fixtureId}:${lang}`;

  const cached = memoryCache.get(cacheKey);
  if (cached && cached.expires > Date.now()) {
    res.setHeader("Cache-Control", `public, s-maxage=${SUCCESS_CACHE_SECONDS}, stale-while-revalidate=86400`);
    return res.status(200).json(cached.value);
  }

  try {
    let pending = inflight.get(cacheKey);
    if (!pending) {
      pending = generatePrediction(fixtureId, lang).finally(() => inflight.delete(cacheKey));
      inflight.set(cacheKey, pending);
    }
    const value = await pending;
    memoryCache.set(cacheKey, { value, expires: Date.now() + MEMORY_CACHE_MS });
    res.setHeader("Cache-Control", `public, s-maxage=${SUCCESS_CACHE_SECONDS}, stale-while-revalidate=86400`);
    return res.status(200).json(value);
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500;
    if (!(err instanceof HttpError)) console.error("[predict] Unexpected error", err);
    res.setHeader("Cache-Control", status === 409 ? "public, s-maxage=300" : "no-store");
    return res.status(status).json({
      error: err instanceof HttpError ? err.message : "Prediction service failed."
    });
  }
}
