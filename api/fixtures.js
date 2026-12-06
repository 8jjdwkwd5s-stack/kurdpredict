export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const timeZone = "Asia/Baghdad";

  const getBaghdadDate = () => {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === "year")?.value || "2026";
    const m = parts.find((p) => p.type === "month")?.value || "12";
    const d = parts.find((p) => p.type === "day")?.value || "07";
    return `${y}-${m}-${d}`;
  };

  const rawDate = typeof req.query?.date === "string" ? req.query.date.trim() : "";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : getBaghdadDate();

  const apiKey =
    process.env.API_FOOTBALL_KEY ||
    process.env.FOOTBALL_API_KEY ||
    process.env.RAPIDAPI_KEY ||
    "";

  if (!apiKey) {
    return res.status(500).json({
      error: "کلیلی API لە Environment Variablesـی Vercel دانەنراوە (API_FOOTBALL_KEY یان FOOTBALL_API_KEY)."
    });
  }

  const useRapidApi = Boolean(process.env.RAPIDAPI_KEY && !process.env.API_FOOTBALL_KEY && !process.env.FOOTBALL_API_KEY);
  const baseUrl = useRapidApi
    ? "https://api-football-v1.p.rapidapi.com/v3/fixtures"
    : "https://v3.football.api-sports.io/fixtures";

  const headers = useRapidApi
    ? {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": "api-football-v1.p.rapidapi.com"
      }
    : {
        "x-apisports-key": apiKey
      };

  try {
    const url = `${baseUrl}?date=${encodeURIComponent(date)}&timezone=${encodeURIComponent(timeZone)}`;
    const upstreamRes = await fetch(url, { headers });
    const data = await upstreamRes.json();

    if (!upstreamRes.ok) {
      return res.status(upstreamRes.status).json({
        error: data?.message || `هەڵەی API-Football (HTTP ${upstreamRes.status})`,
        errors: data?.errors || null
      });
    }

    if (data?.errors && typeof data.errors === "object" && Object.keys(data.errors).length > 0) {
      return res.status(400).json({
        error: Object.values(data.errors)[0],
        errors: data.errors
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "کێشە لە پەیوەندیکردن بە سێرڤەری API-Football"
    });
  }
}
