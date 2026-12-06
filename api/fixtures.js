export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.API_FOOTBALL_KEY || process.env.FOOTBALL_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key is missing in Vercel environment variables" });
  }

  const now = new Date();
  const fallbackDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;

  const rawDate = typeof req.query?.date === "string" ? req.query.date.trim() : "";
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : fallbackDate;

  const rawTz = typeof req.query?.timezone === "string" ? req.query.timezone.trim() : "";
  const safeTz = rawTz && /^[A-Za-z_/+ -]{2,50}$/.test(rawTz) ? rawTz : "Asia/Baghdad";

  try {
    const endpoint = new URL("https://v3.football.api-sports.io/fixtures");
    endpoint.searchParams.set("date", validDate);
    endpoint.searchParams.set("timezone", safeTz);

    const apiRes = await fetch(endpoint.toString(), {
      method: "GET",
      headers: {
        "x-apisports-key": apiKey
      }
    });

    const data = await apiRes.json();

    if (!apiRes.ok) {
      return res.status(apiRes.status).json({
        error: data?.message || `API-Football error (${apiRes.status})`
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Failed to fetch fixtures"
    });
  }
}
