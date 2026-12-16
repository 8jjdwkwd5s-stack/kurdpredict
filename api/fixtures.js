const FD_COMPETITIONS = [
  { code: "CL", name: "UEFA Champions League", rank: 1 },
  { code: "PL", name: "Premier League", rank: 2 },
  { code: "PD", name: "La Liga", rank: 3 },
  { code: "SA", name: "Serie A", rank: 4 },
  { code: "BL1", name: "Bundesliga", rank: 5 },
  { code: "FL1", name: "Ligue 1", rank: 6 }
];

function mapFootballDataMatches(matches, fallbackLeagueName, fallbackLeagueId) {
  return (Array.isArray(matches) ? matches : []).map((m, idx) => ({
    fixture: {
      id: m?.id || idx + 1,
      date: m?.utcDate || new Date().toISOString()
    },
    league: {
      id: m?.competition?.id || fallbackLeagueId,
      name: m?.competition?.name || fallbackLeagueName,
      logo: m?.competition?.emblem || ""
    },
    teams: {
      home: {
        name: m?.homeTeam?.name || m?.homeTeam?.shortName || "Home Team",
        logo: m?.homeTeam?.crest || ""
      },
      away: {
        name: m?.awayTeam?.name || m?.awayTeam?.shortName || "Away Team",
        logo: m?.awayTeam?.crest || ""
      }
    }
  }));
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
  const fdKey = process.env.FOOTBALL_DATA_KEY || "";

  if (!fdKey) {
    return res.status(500).json({
      error: "FOOTBALL_DATA_KEY is not set in Vercel Environment Variables."
    });
  }

  try {
    const collected = [];
    for (const comp of FD_COMPETITIONS) {
      const url = `https://api.football-data.org/v4/competitions/${comp.code}/matches?dateFrom=${encodeURIComponent(date)}&dateTo=${encodeURIComponent(date)}`;
      const r = await fetch(url, {
        headers: { "X-Auth-Token": fdKey }
      });
      if (!r.ok) continue;
      const json = await r.json();
      if (Array.isArray(json?.matches) && json.matches.length > 0) {
        collected.push(...mapFootballDataMatches(json.matches, comp.name, comp.code));
      }
    }

    return res.status(200).json({
      timezone: timeZone,
      date,
      source: "football-data.org",
      results: collected.length,
      response: collected
    });
  } catch (err) {
    return res.status(502).json({
      error: err?.message || "Failed to fetch fixtures from football-data.org."
    });
  }
}
