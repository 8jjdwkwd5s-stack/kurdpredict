// نەخشەی خولە چالاکەکانی ئەکاونتەکەت لە football-data.org لەگەڵ خولە داواکراوەکانی تر
const COMP_RANKS = {
  WC: 1,
  CL: 2,
  EC: 3,
  PL: 4,
  PD: 5,
  SA: 6,   // ئیتالیا - Serie A
  BL1: 7,  // ئەڵمانیا - Bundesliga
  FL1: 8,
  ELC: 9,
  DED: 10,
  PPL: 11,
  BSA: 12,
  TR1: 13, // تورکیا - Süper Lig
  SPL: 14, // سعودیە - Saudi Pro League
  IRQ: 15  // عێراق - Iraq Stars League
};

// ناوی خولەکان بە ڕوونی
const COMP_NAMES = {
  SA: "Serie A (ئیتالیا)",
  BL1: "Bundesliga (ئەڵمانیا)",
  TR1: "Süper Lig (تورکیا)",
  SPL: "Saudi Pro League (سعودیە)",
  IRQ: "Iraq Stars League (عێراق)"
};

function mapFootballDataMatches(matches) {
  return (Array.isArray(matches) ? matches : []).map((m, idx) => {
    const code = m?.competition?.code || "";
    return {
      fixture: {
        id: m?.id || idx + 1,
        date: m?.utcDate || new Date().toISOString(),
        status: m?.status || "TIMED"
      },
      league: {
        id: m?.competition?.id || code || idx + 1,
        code,
        rank: COMP_RANKS[code] || 50,
        name: COMP_NAMES[code] || m?.competition?.name || "Football League",
        logo: m?.competition?.emblem || ""
      },
      teams: {
        home: {
          name: m?.homeTeam?.shortName || m?.homeTeam?.name || "Home Team",
          logo: m?.homeTeam?.crest || ""
        },
        away: {
          name: m?.awayTeam?.shortName || m?.awayTeam?.name || "Away Team",
          logo: m?.awayTeam?.crest || ""
        }
      }
    };
  });
}

function shiftIsoDate(isoDate, daysOffset) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + daysOffset));
  return dt.toISOString().slice(0, 10);
}

async function fetchFdRange(fdKey, dateFrom, dateTo) {
  const url = `https://api.football-data.org/v4/matches?dateFrom=${encodeURIComponent(dateFrom)}&dateTo=${encodeURIComponent(dateTo)}`;
  const r = await fetch(url, {
    headers: { "X-Auth-Token": fdKey }
  });
  const json = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, matches: Array.isArray(json?.matches) ? json.matches : [], message: json?.message };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const timeZone = "Asia/Baghdad";

  const getBaghdadDate = () => {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(new Date());
      const y = parts.find((p) => p.type === "year")?.value;
      const m = parts.find((p) => p.type === "month")?.value;
      const d = parts.find((p) => p.type === "day")?.value;
      if (y && m && d) return `${y}-${m}-${d}`;
    } catch (_) {}
    return new Date().toISOString().slice(0, 10);
  };

  const rawDate = typeof req.query?.date === "string" ? req.query.date.trim() : "";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : getBaghdadDate();
  const fdKey = (process.env.FOOTBALL_DATA_KEY || "").trim();

  if (!fdKey) {
    return res.status(500).json({
      error: "FOOTBALL_DATA_KEY is not set in Vercel Environment Variables."
    });
  }

  try {
    const fromDay = shiftIsoDate(date, -1);
    const toDay = shiftIsoDate(date, 1);
    const rangeRes = await fetchFdRange(fdKey, fromDay, toDay);

    if (!rangeRes.ok) {
      return res.status(rangeRes.status).json({
        error: rangeRes.message || `football-data.org error (HTTP ${rangeRes.status})`
      });
    }

    const baghdadFormatter = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });

    const exactDayMatches = rangeRes.matches.filter((m) => {
      if (!m?.utcDate) return false;
      const localDay = baghdadFormatter.format(new Date(m.utcDate));
      return localDay === date;
    });

    const mapped = mapFootballDataMatches(exactDayMatches);
    mapped.sort((a, b) => new Date(a.fixture.date) - new Date(b.fixture.date));

    return res.status(200).json({
      timezone: timeZone,
      date,
      source: "football-data.org",
      results: mapped.length,
      response: mapped
    });
  } catch (err) {
    return res.status(502).json({
      error: err?.message || "Failed to fetch fixtures from football-data.org."
    });
  }
}
