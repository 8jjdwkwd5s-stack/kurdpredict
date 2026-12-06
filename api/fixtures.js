<!DOCTYPE html>
<html lang="ku" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KurdPredict — شیکاری و پێشبینیی یارییەکان</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body {
      background: #0b0f17;
      color: #f1f5f9;
      min-height: 100vh;
      padding: 24px 16px;
    }
    .container { max-width: 720px; margin: 0 auto; }
    .badge {
      display: inline-block;
      background: rgba(16, 185, 129, 0.15);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.35);
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 13px;
      margin-bottom: 12px;
    }
    h1 { font-size: 28px; margin-bottom: 8px; }
    p.sub { color: #94a3b8; line-height: 1.6; margin-bottom: 20px; }
    .selector-box {
      background: #131a26;
      border: 1px solid #1e293b;
      border-radius: 14px;
      padding: 14px 16px;
      margin-bottom: 16px;
    }
    .selector-label {
      display: block;
      font-size: 13px;
      color: #94a3b8;
      margin-bottom: 8px;
    }
    select {
      width: 100%;
      background: #0b0f17;
      color: #f8fafc;
      border: 1px solid #293548;
      border-radius: 10px;
      padding: 11px 12px;
      font-size: 14px;
      outline: none;
      margin-bottom: 10px;
    }
    select:focus { border-color: #38bdf8; }
    .api-btn {
      width: 100%;
      background: #1e293b;
      color: #e2e8f0;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    .api-btn:hover { background: #273549; }
    .status-msg {
      margin-top: 8px;
      font-size: 12px;
      color: #94a3b8;
      line-height: 1.5;
    }
    .card {
      background: #131a26;
      border: 1px solid #1e293b;
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .match-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 13px;
      color: #94a3b8;
      margin-bottom: 14px;
    }
    .confidence {
      background: rgba(56, 189, 248, 0.14);
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.3);
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
    }
    .teams {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 19px;
      font-weight: 700;
      margin-bottom: 16px;
    }
    .vs { color: #38bdf8; font-size: 14px; padding: 0 8px; }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      text-align: center;
      font-size: 13px;
    }
    .stat-box {
      background: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 10px;
      padding: 10px 6px;
    }
    .stat-label { color: #94a3b8; font-size: 12px; margin-bottom: 4px; }
    .stat-val { color: #f8fafc; font-weight: 600; }
    .btn {
      width: 100%;
      background: #0284c7;
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 12px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 14px;
    }
    .btn:hover { background: #0369a1; }
    .output {
      margin-top: 12px;
      background: #0b0f17;
      border: 1px dashed #334155;
      border-radius: 12px;
      padding: 14px;
      color: #cbd5e1;
      font-size: 14px;
      line-height: 1.7;
      display: none;
    }
  </style>
</head>
<body>
  <div class="container">
    <span class="badge">KurdPredict • Live</span>
    <h1>KurdPredict</h1>
    <p class="sub">پلاتفۆرمی شیکاری ئاماری یارییەکانی تۆپی پێ و پێشبینیی زیرەک. یارییەک هەڵبژێرە یان یارییەکانی ئەمڕۆ لە API-Football بهێنە.</p>

    <div class="selector-box">
      <label class="selector-label" for="matchSelect">هەڵبژاردنی یاری:</label>
      <select id="matchSelect" onchange="changeMatch()"></select>
      <button class="api-btn" type="button" onclick="loadTodayFixtures()">هێنانی یارییەکانی ئەمڕۆ (API-Football)</button>
      <div class="status-msg" id="statusMsg">دۆخی ئێستا: داتای نموونەیی چالاکە. بۆ داتای ڕاستەقینە دوگمەی سەرەوە دابگرە.</div>
    </div>

    <div class="card">
      <div class="match-top">
        <span id="leagueInfo">Premier League • شیکاری نموونەیی</span>
        <span class="confidence" id="confidenceBadge">متمانە: 78%</span>
      </div>
      <div class="teams">
        <span id="teamA">Arsenal</span>
        <span class="vs">VS</span>
        <span id="teamB">Liverpool</span>
      </div>
      <div class="stats">
        <div class="stat-box">
          <div class="stat-label">ئەگەری گۆڵ</div>
          <div class="stat-val" id="goalStat">Over 2.5</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">کۆرنەر</div>
          <div class="stat-val" id="cornerStat">9.5+</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">کارت</div>
          <div class="stat-val" id="cardStat">3.5+</div>
        </div>
      </div>
      <button class="btn" type="button" onclick="toggleAnalysis()">بینینی شیکاریی یارییەکە</button>
      <div class="output" id="analysisBox"></div>
    </div>
  </div>

  <script>
    let matches = {
      m1: {
        label: "Arsenal vs Liverpool — Premier League",
        league: "Premier League • شیکاری نموونەیی",
        teamA: "Arsenal",
        teamB: "Liverpool",
        goal: "Over 2.5",
        corner: "9.5+",
        card: "3.5+",
        confidence: "متمانە: 78%",
        analysis: "هەردوو یانە ڕیتمی هێرشبردنیان بەرزە و لە زۆربەی یارییەکانی ڕابردوودا لێدانی زۆر بۆ سەر گۆڵ تۆمار دەکەن. پەستان لەسەر باڵەکان ئەگەری کۆرنەری زۆر بەهێز دەکات، و لە نیوەی دووەمدا بەهۆی خێرایی یارییەکەوە ئەگەری کارت بوونی هەیە."
      },
      m2: {
        label: "Real Madrid vs Barcelona — La Liga",
        league: "La Liga • شیکاری نموونەیی",
        teamA: "Real Madrid",
        teamB: "Barcelona",
        goal: "Over 2.5 + BTTS",
        corner: "8.5+",
        card: "4.5+",
        confidence: "متمانە: 82%",
        analysis: "لەم جۆرە یارییە گەورانەدا هێڵی پێشەوە هەلی دروستکردنی گۆڵی زۆر دێتە پێش، بەڵام توندوتیژی و کێبڕکێی ناوەڕاستی یاریگا وا دەکات ژمارەی کارتەکان بەرز بێت."
      },
      m3: {
        label: "Inter Milan vs AC Milan — Serie A",
        league: "Serie A • شیکاری نموونەیی",
        teamA: "Inter Milan",
        teamB: "AC Milan",
        goal: "Over 1.5",
        corner: "9.5+",
        card: "4.5+",
        confidence: "متمانە: 75%",
        analysis: "یارییەکی تاکتیکی و پڕ لە بەرکەوتنە؛ ڕێکخستنی هێرش لە باڵەکانەوە کۆرنەر زیاد دەکات و هەستیاریی یارییەکەش ئەگەری کارتە زەردەکان بەرز دەکاتەوە."
      }
    };

    function renderSelectOptions(selectedKey = null) {
      const select = document.getElementById("matchSelect");
      select.innerHTML = "";
      Object.entries(matches).forEach(([key, item]) => {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = item.label;
        select.appendChild(opt);
      });
      if (selectedKey && matches[selectedKey]) {
        select.value = selectedKey;
      }
      changeMatch();
    }

    function changeMatch() {
      const id = document.getElementById("matchSelect").value;
      const m = matches[id];
      if (!m) return;
      document.getElementById("leagueInfo").textContent = m.league;
      document.getElementById("teamA").textContent = m.teamA;
      document.getElementById("teamB").textContent = m.teamB;
      document.getElementById("goalStat").textContent = m.goal;
      document.getElementById("cornerStat").textContent = m.corner;
      document.getElementById("cardStat").textContent = m.card;
      document.getElementById("confidenceBadge").textContent = m.confidence;
      document.getElementById("analysisBox").textContent = m.analysis;
    }

    function toggleAnalysis() {
      const box = document.getElementById("analysisBox");
      if (!box.textContent.trim()) {
        changeMatch();
      }
      box.style.display = box.style.display === "block" ? "none" : "block";
    }

    async function loadTodayFixtures() {
      const statusEl = document.getElementById("statusMsg");
      const today = new Date().toISOString().split("T")[0];
      statusEl.textContent = `خەریکی هێنانی یارییەکانی بەرواری ${today}...`;

      try {
        const res = await fetch(`/api/fixtures?date=${encodeURIComponent(today)}`);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const list = Array.isArray(data.response) ? data.response.slice(0, 15) : [];

        if (list.length === 0) {
          statusEl.textContent = `هیچ یارییەک بۆ بەرواری ${today} نەدۆزرایەوە؛ داتای نموونەیی هێڵدراوەتەوە.`;
          return;
        }

        const liveMatches = {};
        list.forEach((item, index) => {
          const home = item.teams?.home?.name || "Team A";
          const away = item.teams?.away?.name || "Team B";
          const league = item.league?.name || "Football Match";
          const statusShort = item.fixture?.status?.short || "NS";
          const key = `live_${item.fixture?.id || index}`;

          liveMatches[key] = {
            label: `${home} vs ${away} — ${league} (${statusShort})`,
            league: `${league} • دۆخ: ${statusShort}`,
            teamA: home,
            teamB: away,
            goal: "Over 1.5",
            corner: "8.5+",
            card: "3.5+",
            confidence: "متمانە: 74%",
            analysis: `شیکاریی سەرەتایی بۆ یاریی نێوان ${home} و ${away} لە خولی ${league} (باری یاری: ${statusShort}). لە قۆناغی داهاتوودا ئاماری وردتر و شیکاریی قووڵتر بە Gemini زیاد دەکرێت.`
          };
        });

        matches = liveMatches;
        renderSelectOptions();
        statusEl.textContent = `${list.length} یاری بۆ بەرواری ${today} بە سەرکەوتوویی هێنران.`;
      } catch (err) {
        statusEl.textContent = `کێشە لە هێنانی داتا ڕوویدا (${err.message}). داتای نموونەیی هێڵدراوەتەوە.`;
      }
    }

    renderSelectOptions();
  </script>
</body>
</html>
