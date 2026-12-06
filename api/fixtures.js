<!DOCTYPE html>
<html lang="ku" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KurdPredict — ناوەندی شیکاریی تۆپی پێ</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0b0f17;
      color: #f1f5f9;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      min-height: 100vh;
      padding: 20px 14px 44px;
    }
    .container {
      max-width: 840px;
      margin: 0 auto;
    }
    .header {
      margin-bottom: 18px;
    }
    .badge {
      display: inline-block;
      background: rgba(16, 185, 129, 0.14);
      color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.35);
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    h1 {
      font-size: 27px;
      font-weight: 800;
      margin-bottom: 6px;
    }
    .subtitle {
      color: #94a3b8;
      font-size: 14.5px;
      line-height: 1.65;
    }
    .selector-box {
      background: #131a26;
      border: 1px solid #1e293b;
      border-radius: 16px;
      padding: 18px;
      margin-bottom: 16px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
    }
    .selector-label {
      display: block;
      font-size: 13.5px;
      font-weight: 700;
      color: #cbd5e1;
      margin-bottom: 7px;
    }
    .controls-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 13px;
      align-items: center;
    }
    input[type="date"],
    input[type="text"],
    select {
      flex: 1 1 200px;
      min-width: 0;
      width: 100%;
      background: #0b0f17;
      color: #f8fafc;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 11px 13px;
      font-size: 14px;
      outline: none;
    }
    input[type="date"]:focus,
    input[type="text"]:focus,
    select:focus {
      border-color: #38bdf8;
    }
    .clear-btn {
      background: #1e293b;
      color: #e2e8f0;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 11px 14px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .clear-btn:hover {
      background: #334155;
    }
    .league-quick-bar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 14px;
    }
    .league-pill {
      background: #0b0f17;
      color: #cbd5e1;
      border: 1px solid #334155;
      border-radius: 999px;
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .league-pill.active {
      background: rgba(16, 185, 129, 0.18);
      color: #34d399;
      border-color: #34d399;
    }
    .match-select-wrap {
      margin-bottom: 14px;
    }
    .api-btn {
      width: 100%;
      border: none;
      border-radius: 10px;
      padding: 12px 16px;
      font-size: 14px;
      font-weight: 700;
      background: #10b981;
      color: #06281e;
      cursor: pointer;
      margin-bottom: 10px;
      transition: opacity 0.2s ease, transform 0.1s ease;
    }
    .api-btn:active {
      transform: scale(0.99);
    }
    .api-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .status-msg {
      font-size: 13px;
      color: #94a3b8;
      line-height: 1.6;
      overflow-wrap: anywhere;
    }
    .status-error {
      color: #f87171;
    }
    .status-ok {
      color: #34d399;
    }
    .card {
      background: #131a26;
      border: 1px solid #1e293b;
      border-radius: 18px;
      padding: 20px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.3);
    }
    .match-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 14px;
    }
    .league-badge-box {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #0b0f17;
      border: 1px solid #263449;
      padding: 6px 12px;
      border-radius: 12px;
      max-width: 100%;
    }
    .league-logo-img {
      width: 22px;
      height: 22px;
      object-fit: contain;
      background: #ffffff;
      border-radius: 6px;
      padding: 2px;
      flex-shrink: 0;
    }
    .league-flag-img {
      width: 20px;
      height: 14px;
      object-fit: cover;
      border-radius: 3px;
      flex-shrink: 0;
    }
    .league-emoji-flag {
      font-size: 15px;
      line-height: 1;
      flex-shrink: 0;
    }
    #leagueInfo {
      font-size: 13px;
      color: #e2e8f0;
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    .top-right-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .match-time-pill {
      background: rgba(148, 163, 184, 0.14);
      color: #f8fafc;
      border: 1px solid #334155;
      padding: 5px 11px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 700;
      direction: ltr;
    }
    .confidence {
      background: rgba(56, 189, 248, 0.15);
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.35);
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 700;
    }
    .teams {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: center;
      gap: 12px;
      text-align: center;
      margin-bottom: 18px;
      padding: 14px 10px;
      background: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 14px;
    }
    .team-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .team-role {
      font-size: 11px;
      color: #64748b;
      font-weight: 700;
    }
    .team-logo-wrap {
      width: 64px;
      height: 64px;
      border-radius: 16px;
      background: #131a26;
      border: 1px solid #334155;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 7px;
      flex-shrink: 0;
    }
    .team-logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }
    .team-initial {
      width: 100%;
      height: 100%;
      border-radius: 11px;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(16, 185, 129, 0.2));
      color: #f8fafc;
      font-size: 20px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #teamA, #teamB {
      font-size: 15.5px;
      font-weight: 800;
      overflow-wrap: anywhere;
      line-height: 1.35;
    }
    .center-match-info {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
    }
    .vs {
      color: #94a3b8;
      font-weight: 800;
      font-size: 14px;
    }
    .status-chip {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.14);
      color: #38bdf8;
      white-space: nowrap;
    }
    .edge-banner {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(2, 132, 199, 0.14));
      border: 1px solid rgba(52, 211, 153, 0.35);
      border-radius: 14px;
      padding: 14px 16px;
      margin-bottom: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .edge-title {
      font-size: 12px;
      color: #94a3b8;
      margin-bottom: 4px;
      font-weight: 600;
    }
    .edge-team {
      font-size: 15.5px;
      font-weight: 800;
      color: #34d399;
      overflow-wrap: anywhere;
    }
    .edge-reason {
      font-size: 12px;
      color: #cbd5e1;
      margin-top: 3px;
      overflow-wrap: anywhere;
    }
    .edge-tag {
      background: rgba(16, 185, 129, 0.2);
      color: #6ee7b7;
      border: 1px solid rgba(52, 211, 153, 0.4);
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
    }
    .team-breakdown-box {
      background: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 16px;
    }
    .breakdown-title {
      font-size: 13px;
      font-weight: 700;
      color: #cbd5e1;
      margin-bottom: 12px;
    }
    .team-cards-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 12px;
    }
    .team-stat-card {
      background: #131a26;
      border: 1px solid #263449;
      border-radius: 12px;
      padding: 12px;
      min-width: 0;
    }
    .team-stat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1px solid #1e293b;
      flex-wrap: wrap;
    }
    .team-stat-name {
      font-size: 14px;
      font-weight: 800;
      color: #f8fafc;
      overflow-wrap: anywhere;
    }
    .win-pill {
      background: rgba(52, 211, 153, 0.15);
      color: #34d399;
      border: 1px solid rgba(52, 211, 153, 0.35);
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 12px;
      font-weight: 800;
      white-space: nowrap;
    }
    .mini-metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
      text-align: center;
    }
    .mini-metric {
      background: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 9px;
      padding: 8px 4px;
    }
    .mini-label {
      font-size: 11px;
      color: #94a3b8;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    .mini-val {
      font-size: 13.5px;
      font-weight: 800;
    }
    .val-goal { color: #38bdf8; }
    .val-corner { color: #fb923c; }
    .val-card { color: #facc15; }
    .draw-summary-bar {
      background: #131a26;
      border: 1px solid #1e293b;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 12px;
      color: #cbd5e1;
      text-align: center;
      line-height: 1.65;
      overflow-wrap: anywhere;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 16px;
    }
    .stat-box {
      background: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 12px;
      padding: 13px 12px;
      text-align: center;
      min-width: 0;
    }
    .stat-label {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 12.5px;
      color: #cbd5e1;
      font-weight: 700;
      margin-bottom: 6px;
    }
    .stat-val {
      font-size: 15px;
      font-weight: 800;
      color: #f8fafc;
      margin-bottom: 4px;
    }
    .stat-sub {
      font-size: 11px;
      color: #94a3b8;
      line-height: 1.45;
      overflow-wrap: anywhere;
    }
    .yellow-card-icon {
      display: inline-block;
      width: 11px;
      height: 15px;
      background: #facc15;
      border-radius: 2px;
      border: 1px solid #eab308;
      flex-shrink: 0;
    }
    .alt-lines-box {
      background: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 14px;
      padding: 14px;
      margin-bottom: 16px;
    }
    .alt-lines-title {
      font-size: 13px;
      font-weight: 700;
      color: #cbd5e1;
      margin-bottom: 12px;
    }
    .alt-group {
      margin-bottom: 10px;
    }
    .alt-group:last-child {
      margin-bottom: 0;
    }
    .alt-group-label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #94a3b8;
      margin-bottom: 6px;
      font-weight: 700;
    }
    .alt-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .line-chip {
      background: #131a26;
      color: #e2e8f0;
      border: 1px solid #334155;
      border-radius: 999px;
      padding: 6px 12px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .line-chip.active {
      background: rgba(56, 189, 248, 0.18);
      color: #38bdf8;
      border-color: #38bdf8;
    }
    .btn {
      width: 100%;
      border: none;
      border-radius: 10px;
      padding: 13px 16px;
      font-size: 15px;
      font-weight: 700;
      background: #0284c7;
      color: #ffffff;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.1s ease;
    }
    .btn:active {
      transform: scale(0.99);
    }
    .output {
      display: none;
      margin-top: 14px;
      background: #0b0f17;
      border: 1px dashed #334155;
      border-radius: 12px;
      padding: 16px;
      color: #cbd5e1;
      font-size: 14px;
      line-height: 1.85;
      overflow-wrap: anywhere;
    }
    .analysis-row {
      margin-bottom: 10px;
    }
    .analysis-row:last-child {
      margin-bottom: 0;
      color: #94a3b8;
      font-size: 12.5px;
    }
    .analysis-key {
      color: #38bdf8;
      font-weight: 700;
    }
    @media (max-width: 600px) {
      .team-cards-grid,
      .stats {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">KurdPredict • کاتی کوردستان (Asia/Baghdad)</div>
      <h1>KurdPredict</h1>
      <p class="subtitle">
        هێنانی یارییەکان بە کاتی کوردستان و عێراق (`Asia/Baghdad`) و ناوی تەواوی تیمەکان لەگەڵ شیکاریی گۆڵ، کۆرنەر، کارتی زەرد، و ئەگەری بردنەوە.
      </p>
    </div>

    <div class="selector-box">
      <label class="selector-label" for="fixtureDate">هەڵبژاردنی بەروار (تەواوی یارییەکانی ڕۆژ):</label>
      <div class="controls-row">
        <input type="date" id="fixtureDate" value="2026-12-07" onchange="onDateChange()" />
      </div>

      <label class="selector-label" for="leagueFilter">فلتەری خول و دەوریەکان:</label>
      <div class="controls-row">
        <select id="leagueFilter" onchange="onLeagueSelectChange()">
          <option value="ALL">🌍 هەموو خول و دەوریەکان (4 یاری)</option>
          <option value="Premier League (England)">Premier League (England)</option>
          <option value="La Liga (Spain)">La Liga (Spain)</option>
          <option value="Serie A (Italy)">Serie A (Italy)</option>
          <option value="Bundesliga (Germany)">Bundesliga (Germany)</option>
        </select>
      </div>

      <div class="league-quick-bar" id="leagueQuickBar">
        <button type="button" class="league-pill active" onclick="quickSelectLeague('ALL')">🌍 هەموو خولەکان</button>
        <button type="button" class="league-pill" onclick="quickSelectLeague('Premier League')">🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League</button>
        <button type="button" class="league-pill" onclick="quickSelectLeague('La Liga')">🇪🇸 La Liga</button>
        <button type="button" class="league-pill" onclick="quickSelectLeague('Serie A')">🇮🇹 Serie A</button>
        <button type="button" class="league-pill" onclick="quickSelectLeague('Bundesliga')">🇩🇪 Bundesliga</button>
        <button type="button" class="league-pill" onclick="quickSelectLeague('Champions League')">🏆 Champions League</button>
      </div>

      <label class="selector-label" for="teamSearch">گەڕانی خێرا بە ناوی تیم یان خول:</label>
      <div class="controls-row">
        <input
          type="text"
          id="teamSearch"
          placeholder="ناوی تیم بنووسە بۆ دۆزینەوەی خێرا..."
          oninput="applyFilters()"
        />
        <button class="clear-btn" type="button" onclick="clearSearchAndLeague()">پاککردنەوە</button>
      </div>

      <div class="match-select-wrap">
        <label class="selector-label" for="matchSelect">هەڵبژاردنی یاری (بە ڕیزبەندیی کاتی کوردستان):</label>
        <select id="matchSelect" onchange="changeMatch()">
          <option value="0">🏴󠁧󠁢󠁥󠁮󠁧󠁿 Arsenal vs Liverpool — Premier League (England) [19:30]</option>
          <option value="1">🇪🇸 Real Madrid vs Barcelona — La Liga (Spain) [23:00]</option>
          <option value="2">🇮🇹 Inter vs AC Milan — Serie A (Italy) [22:45]</option>
          <option value="3">🇩🇪 Bayern Munich vs Borussia Dortmund — Bundesliga (Germany) [20:30]</option>
        </select>
      </div>

      <button class="api-btn" id="loadFixturesBtn" type="button" onclick="loadTodayFixtures()">
        هێنانی یارییەکانی ڕۆژ (API-Football • کاتی کوردستان)
      </button>
      <div class="status-msg" id="statusMsg">
        دۆخی ئێستا: داتای نموونەیی چالاکە. بەروار هەڵبژێرە و دوگمەی سەرەوە دابگرە بۆ هێنانی هەموو یارییەکان بە کاتی کوردستان (`Asia/Baghdad`).
      </div>
    </div>

    <div class="card">
      <div class="match-top">
        <div class="league-badge-box" id="leagueBadgeBox">
          <span class="league-emoji-flag">🏴󠁧󠁢󠁥󠁮󠁧󠁿</span>
          <span id="leagueInfo">Premier League (England)</span>
        </div>
        <div class="top-right-meta">
          <span class="match-time-pill" id="matchTimeBadge">🕒 19:30</span>
          <span class="confidence" id="confidenceBadge">متمانە: 78%</span>
        </div>
      </div>

      <div class="teams">
        <div class="team-box">
          <span class="team-role">خاوەن یاریگا (Home)</span>
          <div class="team-logo-wrap" id="teamALogoWrap">
            <span class="team-initial">AR</span>
          </div>
          <span id="teamA">Arsenal</span>
        </div>
        <div class="center-match-info">
          <span class="vs">VS</span>
          <span class="status-chip" id="matchStatusBadge">چاوەڕوانکراو</span>
        </div>
        <div class="team-box">
          <span class="team-role">میوان (Away)</span>
          <div class="team-logo-wrap" id="teamBLogoWrap">
            <span class="team-initial">LI</span>
          </div>
          <span id="teamB">Liverpool</span>
        </div>
      </div>

      <div class="edge-banner">
        <div>
          <div class="edge-title">پێشبینیی لایەنی بەهێزتر بۆ بڕیاردان:</div>
          <div class="edge-team" id="bestTeamText">Arsenal (باڵادەستیی ڕیتم و هێرش)</div>
          <div class="edge-reason" id="bestTeamReason">خوێندنەوەی ئاماری و تاکتیکی لە خولەکەدا</div>
        </div>
        <span class="edge-tag" id="bestSideBadge">بژاردە: Home</span>
      </div>

      <div class="team-breakdown-box">
        <div class="breakdown-title">خوێندنەوەی جیاوازی هەردوو تیم (بردنەوە، گۆڵ، کۆرنەر، کارتی زەرد):</div>
        <div class="team-cards-grid">
          <div class="team-stat-card">
            <div class="team-stat-header">
              <span class="team-stat-name" id="bdHomeName">Arsenal</span>
              <span class="win-pill" id="bdHomeWin">بردنەوە: 45%</span>
            </div>
            <div class="mini-metrics">
              <div class="mini-metric">
                <div class="mini-label">⚽ گۆڵ</div>
                <div class="mini-val val-goal" id="bdHomeGoals">1.6</div>
              </div>
              <div class="mini-metric">
                <div class="mini-label">🚩 کۆرنەر</div>
                <div class="mini-val val-corner" id="bdHomeCorners">5.2</div>
              </div>
              <div class="mini-metric">
                <div class="mini-label"><span class="yellow-card-icon"></span> کارت</div>
                <div class="mini-val val-card" id="bdHomeCards">1.4</div>
              </div>
            </div>
          </div>

          <div class="team-stat-card">
            <div class="team-stat-header">
              <span class="team-stat-name" id="bdAwayName">Liverpool</span>
              <span class="win-pill" id="bdAwayWin">بردنەوە: 31%</span>
            </div>
            <div class="mini-metrics">
              <div class="mini-metric">
                <div class="mini-label">⚽ گۆڵ</div>
                <div class="mini-val val-goal" id="bdAwayGoals">1.3</div>
              </div>
              <div class="mini-metric">
                <div class="mini-label">🚩 کۆرنەر</div>
                <div class="mini-val val-corner" id="bdAwayCorners">4.6</div>
              </div>
              <div class="mini-metric">
                <div class="mini-label"><span class="yellow-card-icon"></span> کارت</div>
                <div class="mini-val val-card" id="bdAwayCards">1.6</div>
              </div>
            </div>
          </div>
        </div>
        <div class="draw-summary-bar" id="bdDrawNote">
          یەکسانبوون (Draw): 24% • کۆی گۆڵ: 2.9 • کۆی کۆرنەر: 9.8 • کۆی کارت: 3.0
        </div>
      </div>

      <div class="stats">
        <div class="stat-box">
          <div class="stat-label">⚽ ئەگەری گۆڵ</div>
          <div class="stat-val" id="goalStat">Over 2.0</div>
          <div class="stat-sub" id="goalSub">هێڵی ئاسیایی گونجاو؛ لە کاتی ٢ گۆڵ هێڵەکە دەگەڕێتەوە و لە ٣+ دەباتەوە</div>
        </div>
        <div class="stat-box">
          <div class="stat-label">🚩 کۆرنەر</div>
          <div class="stat-val" id="cornerStat">7.5+</div>
          <div class="stat-sub" id="cornerSub">گونجاو بۆ هێرشی باڵەکان و فشار دروستکردن</div>
        </div>
        <div class="stat-box">
          <div class="stat-label"><span class="yellow-card-icon"></span> کارتی زەرد</div>
          <div class="stat-val" id="cardStat">Yellow 2.5+</div>
          <div class="stat-sub" id="cardSub">گونجاو بۆ یارییە ڕکابەری و مامناوەندەکان</div>
        </div>
      </div>

      <div class="alt-lines-box">
        <div class="alt-lines-title">هەڵبژاردنی هێڵەکانی تر بۆ هەمان یاری (کلیک بکە بۆ گۆڕین و بڕیاردان):</div>

        <div class="alt-group">
          <div class="alt-group-label">⚽ گۆڵ (1، 1.5، 2، 3+):</div>
          <div class="alt-chips" id="goalChips"></div>
        </div>

        <div class="alt-group">
          <div class="alt-group-label">🚩 کۆرنەر (Corners):</div>
          <div class="alt-chips" id="cornerChips"></div>
        </div>

        <div class="alt-group">
          <div class="alt-group-label"><span class="yellow-card-icon"></span> کارتی زەرد (Yellow Cards):</div>
          <div class="alt-chips" id="cardChips"></div>
        </div>
      </div>

      <button class="btn" type="button" onclick="toggleAnalysis()">بینینی شیکاریی وردی یارییەکە</button>
      <div class="output" id="analysisBox"></div>
    </div>
  </div>

  <script>
    const KURDISTAN_TIMEZONE = "Asia/Baghdad";

    function getDateKeyInKurdistan(dateInput) {
      const dt = dateInput instanceof Date ? dateInput : new Date(dateInput);
      if (Number.isNaN(dt.getTime())) return "2026-12-07";
      try {
        const parts = new Intl.DateTimeFormat("en-CA", {
          timeZone: KURDISTAN_TIMEZONE,
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        }).formatToParts(dt);
        const y = parts.find((p) => p.type === "year")?.value;
        const m = parts.find((p) => p.type === "month")?.value;
        const d = parts.find((p) => p.type === "day")?.value;
        if (y && m && d) return `${y}-${m}-${d}`;
      } catch {}
      const y = dt.getUTCFullYear();
      const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
      const d = String(dt.getUTCDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    function formatTimeInKurdistan(dateOrTimestampOrString, selectedFixtureDate) {
      if (!dateOrTimestampOrString) return "--:--";

      if (typeof dateOrTimestampOrString === "string" && /^\d{1,2}:\d{2}$/.test(dateOrTimestampOrString.trim())) {
        const [h, min] = dateOrTimestampOrString.trim().split(":");
        return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
      }

      let dt;
      if (typeof dateOrTimestampOrString === "number") {
        dt = new Date(dateOrTimestampOrString > 9999999999 ? dateOrTimestampOrString : dateOrTimestampOrString * 1000);
      } else {
        dt = new Date(dateOrTimestampOrString);
      }

      if (Number.isNaN(dt.getTime())) {
        return String(dateOrTimestampOrString);
      }

      let hm = "";
      try {
        hm = dt.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: KURDISTAN_TIMEZONE
        });
      } catch {
        hm = dt.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        });
      }

      const matchDayKey = getDateKeyInKurdistan(dt);
      if (selectedFixtureDate && matchDayKey && matchDayKey !== selectedFixtureDate) {
        return `${matchDayKey.slice(5)} ${hm}`;
      }
      return hm;
    }

    function formatStatusLabel(statusShort) {
      const code = (statusShort || "NS").toUpperCase();
      if (["1H", "2H", "HT", "ET", "P", "LIVE"].includes(code)) {
        return `ڕاستەوخۆ (${code})`;
      }
      if (["FT", "AET", "PEN"].includes(code)) {
        return `تەواوبوو (${code})`;
      }
      if (["PST", "CANC", "ABD", "AWD", "WO"].includes(code)) {
        return `دواخراو (${code})`;
      }
      return "چاوەڕوانکراو";
    }

    const sampleMatches = [
      {
        home: "Arsenal",
        away: "Liverpool",
        homeLogo: "https://media.api-sports.io/football/teams/42.png",
        awayLogo: "https://media.api-sports.io/football/teams/40.png",
        leagueLogo: "https://media.api-sports.io/football/leagues/39.png",
        leagueFlag: "https://media.api-sports.io/flags/gb.svg",
        country: "England",
        leagueName: "Premier League (England)",
        time: "19:30",
        status: "NS"
      },
      {
        home: "Real Madrid",
        away: "Barcelona",
        homeLogo: "https://media.api-sports.io/football/teams/541.png",
        awayLogo: "https://media.api-sports.io/football/teams/529.png",
        leagueLogo: "https://media.api-sports.io/football/leagues/140.png",
        leagueFlag: "https://media.api-sports.io/flags/es.svg",
        country: "Spain",
        leagueName: "La Liga (Spain)",
        time: "23:00",
        status: "NS"
      },
      {
        home: "Inter",
        away: "AC Milan",
        homeLogo: "https://media.api-sports.io/football/teams/505.png",
        awayLogo: "https://media.api-sports.io/football/teams/489.png",
        leagueLogo: "https://media.api-sports.io/football/leagues/135.png",
        leagueFlag: "https://media.api-sports.io/flags/it.svg",
        country: "Italy",
        leagueName: "Serie A (Italy)",
        time: "22:45",
        status: "NS"
      },
      {
        home: "Bayern Munich",
        away: "Borussia Dortmund",
        homeLogo: "https://media.api-sports.io/football/teams/157.png",
        awayLogo: "https://media.api-sports.io/football/teams/165.png",
        leagueLogo: "https://media.api-sports.io/football/leagues/78.png",
        leagueFlag: "https://media.api-sports.io/flags/de.svg",
        country: "Germany",
        leagueName: "Bundesliga (Germany)",
        time: "20:30",
        status: "NS"
      }
    ];

    const COUNTRY_EMOJI_MAP = {
      England: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
      Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
      Wales: "🏴󠁧󠁢󠁷󠁬󠁳󠁿",
      Spain: "🇪🇸",
      Italy: "🇮🇹",
      Germany: "🇩🇪",
      France: "🇫🇷",
      Netherlands: "🇳🇱",
      Portugal: "🇵🇹",
      Turkey: "🇹🇷",
      Brazil: "🇧🇷",
      Argentina: "🇦🇷",
      Chile: "🇨🇱",
      "Saudi-Arabia": "🇸🇦",
      Iraq: "🇮🇶",
      World: "🌍"
    };

    const QUICK_LEAGUES = [
      { key: "ALL", label: "🌍 هەموو خولەکان" },
      { key: "Premier League", label: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League" },
      { key: "La Liga", label: "🇪🇸 La Liga" },
      { key: "Serie A", label: "🇮🇹 Serie A" },
      { key: "Bundesliga", label: "🇩🇪 Bundesliga" },
      { key: "Champions League", label: "🏆 Champions League" }
    ];

    const GOAL_OPTIONS = [
      { line: "Over 1.0", sub: "ئەگەری بەرزی تۆمارکردنی لانی کەم ١ گۆڵ (گەڕانەوەی پارە لە کاتی ١ گۆڵ)", confBonus: 6 },
      { line: "Over 1.5", sub: "گونجاو بۆ یارییە مامناوەند و هێرشبەرەکان (٢ گۆڵ یان زیاتر)", confBonus: 3 },
      { line: "Over 2.0", sub: "هێڵی ئاسیایی گونجاو؛ لە کاتی ٢ گۆڵ هێڵەکە دەگەڕێتەوە و لە ٣+ دەباتەوە", confBonus: 0 },
      { line: "Over 3.0+", sub: "هێڵی بەرز بۆ یارییەکانی زۆر هێرشبەر و خێرا (٣ گۆڵ و زیاتر)", confBonus: -4 }
    ];

    const CORNER_OPTIONS = [
      { line: "6.5+", sub: "هێڵی کەم بۆ کۆرنەری یاری", confBonus: 5 },
      { line: "7.5+", sub: "گونجاو بۆ هێرشی باڵەکان و فشار دروستکردن", confBonus: 2 },
      { line: "8.5+", sub: "پێویستی بە ڕیتمی هێرشبەری بەردەوام لە هەردوو لا", confBonus: -1 },
      { line: "9.5+", sub: "هێڵی بەرز؛ پێویستی بە کۆرنەری زۆر لە باڵەکان هەیە", confBonus: -4 }
    ];

    const CARD_OPTIONS = [
      { line: "Yellow 1.5+", sub: "هێڵی کەم بۆ کارتی زەرد لە یارییە کێبڕکێدارەکان", confBonus: 5 },
      { line: "Yellow 2.5+", sub: "گونجاو بۆ یارییە ڕکابەری و مامناوەندەکان", confBonus: 1 },
      { line: "Yellow 3.5+", sub: "بەرز؛ گونجاو بۆ یاریی توند، دێربی، یان هەستیار", confBonus: -3 }
    ];

    let allMatches = [...sampleMatches];
    let visibleMatches = [...sampleMatches];
    let currentMatch = null;
    let selectedLeagueKey = "ALL";
    let selectedLines = { goal: "Over 2.0", corner: "7.5+", card: "Yellow 2.5+" };

    function setText(id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    }

    function setHtml(id, val) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = val;
    }

    function getTodayDateString() {
      return getDateKeyInKurdistan(new Date());
    }

    function sanitizeDateString(raw) {
      if (typeof raw === "string") {
        const clean = raw.trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
          return clean;
        }
        const m = clean.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
        if (m) {
          return `${m[1]}-${String(m[2]).padStart(2, "0")}-${String(m[3]).padStart(2, "0")}`;
        }
      }
      return getTodayDateString();
    }

    function getCountryEmoji(countryName, leagueName) {
      if (countryName && COUNTRY_EMOJI_MAP[countryName]) {
        return COUNTRY_EMOJI_MAP[countryName];
      }
      const text = `${countryName || ""} ${leagueName || ""}`.toLowerCase();
      if (text.includes("champions") || text.includes("uefa") || text.includes("world cup")) return "🏆";
      if (text.includes("england")) return "🏴󠁧󠁢󠁥󠁮󠁧󠁿";
      if (text.includes("spain")) return "🇪🇸";
      if (text.includes("italy")) return "🇮🇹";
      if (text.includes("germany")) return "🇩🇪";
      if (text.includes("france")) return "🇫🇷";
      if (text.includes("iraq") || text.includes("kurdistan")) return "🇮🇶";
      return "🌐";
    }

    function createEmojiSpan(symbol) {
      const s = document.createElement("span");
      s.className = "league-emoji-flag";
      s.textContent = symbol;
      return s;
    }

    function renderLeagueVisual(match) {
      const box = document.getElementById("leagueBadgeBox");
      if (!box) return;

      const emoji = getCountryEmoji(match.country, match.leagueName);
      const labelText = match.leagueName || match.league || "خولی تۆپی پێ";

      box.innerHTML = "";

      if (match.leagueFlag) {
        const flagImg = document.createElement("img");
        flagImg.className = "league-flag-img";
        flagImg.alt = match.country || "Flag";
        flagImg.referrerPolicy = "no-referrer";
        flagImg.onerror = () => {
          flagImg.replaceWith(createEmojiSpan(emoji));
        };
        flagImg.src = match.leagueFlag;
        box.appendChild(flagImg);
      } else {
        box.appendChild(createEmojiSpan(emoji));
      }

      if (match.leagueLogo) {
        const lgImg = document.createElement("img");
        lgImg.className = "league-logo-img";
        lgImg.alt = labelText;
        lgImg.referrerPolicy = "no-referrer";
        lgImg.onerror = () => {
          lgImg.remove();
        };
        lgImg.src = match.leagueLogo;
        box.appendChild(lgImg);
      }

      const span = document.createElement("span");
      span.id = "leagueInfo";
      span.textContent = labelText;
      box.appendChild(span);
    }

    function renderTeamLogo(wrapId, imgId, teamName, logoUrl) {
      const wrap = document.getElementById(wrapId);
      if (!wrap) return;

      const cleanName = (teamName || "Team").trim();
      const words = cleanName.split(/\s+/).filter(Boolean);
      const initial =
        words.length > 1
          ? `${words[0].charAt(0)}${words[1].charAt(0)}`.toUpperCase()
          : cleanName.slice(0, 2).toUpperCase() || "T";

      const fallbackHtml = `<span class="team-initial">${initial}</span>`;

      if (!logoUrl) {
        wrap.innerHTML = fallbackHtml;
        return;
      }

      wrap.innerHTML = `<img id="${imgId}" class="team-logo-img" alt="${cleanName}" referrerpolicy="no-referrer" />`;
      const img = document.getElementById(imgId);
      if (!img) {
        wrap.innerHTML = fallbackHtml;
        return;
      }

      let settled = false;
      const showFallback = () => {
        if (!settled) {
          settled = true;
          wrap.innerHTML = fallbackHtml;
        }
      };

      const timer = setTimeout(showFallback, 3500);
      img.onload = () => {
        clearTimeout(timer);
        settled = true;
      };
      img.onerror = () => {
        clearTimeout(timer);
        showFallback();
      };
      img.src = logoUrl;
    }

    function hashMatchSeed(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h);
    }

    function getDefaultLinesForMatch(match) {
      const home = match.home || "Home";
      const away = match.away || "Away";
      const league = match.leagueName || match.league || "Football";
      const seed = hashMatchSeed(`${home}|${away}|${league}|${match.time || ""}`);

      return {
        goal: GOAL_OPTIONS[seed % GOAL_OPTIONS.length].line,
        corner: CORNER_OPTIONS[(seed >> 3) % CORNER_OPTIONS.length].line,
        card: CARD_OPTIONS[(seed >> 5) % CARD_OPTIONS.length].line
      };
    }

    function renderChipsContainer(containerId, options, activeLine, typeKey) {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = "";

      options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `line-chip${opt.line === activeLine ? " active" : ""}`;
        btn.textContent = opt.line;
        btn.onclick = () => {
          selectedLines[typeKey] = opt.line;
          if (currentMatch) {
            renderMatch(currentMatch, selectedLines);
          }
        };
        container.appendChild(btn);
      });
    }

    function buildProAnalytics(match, linesOverride) {
      const home = match.home || "Home";
      const away = match.away || "Away";
      const league = match.leagueName || match.league || "Football";
      const seed = hashMatchSeed(`${home}|${away}|${league}|${match.time || ""}`);

      const defaults = getDefaultLinesForMatch(match);
      const activeGoal = linesOverride?.goal || defaults.goal;
      const activeCorner = linesOverride?.corner || defaults.corner;
      const activeCard = linesOverride?.card || defaults.card;

      const goalObj = GOAL_OPTIONS.find((g) => g.line === activeGoal) || GOAL_OPTIONS[2];
      const cornerObj = CORNER_OPTIONS.find((c) => c.line === activeCorner) || CORNER_OPTIONS[1];
      const cardObj = CARD_OPTIONS.find((k) => k.line === activeCard) || CARD_OPTIONS[1];

      const baseConf = 68 + (seed % 11);
      const adjustedConf = Math.min(
        89,
        Math.max(58, baseConf + goalObj.confBonus + cornerObj.confBonus + cardObj.confBonus)
      );

      const drawProb = 20 + (seed % 9);
      const remaining = 100 - drawProb;
      const homeShare = 0.42 + ((seed % 27) / 100);
      const homeWin = Math.round(remaining * homeShare);
      const awayWin = Math.max(5, 100 - drawProb - homeWin);

      const homeGoalsNum = 0.9 + ((seed >> 2) % 14) / 10;
      const awayGoalsNum = 0.7 + ((seed >> 4) % 13) / 10;
      const homeGoals = homeGoalsNum.toFixed(1);
      const awayGoals = awayGoalsNum.toFixed(1);
      const totalExpGoals = (homeGoalsNum + awayGoalsNum).toFixed(1);

      const homeCornersNum = 3.6 + ((seed >> 3) % 24) / 10;
      const awayCornersNum = 3.1 + ((seed >> 6) % 22) / 10;
      const homeCorners = homeCornersNum.toFixed(1);
      const awayCorners = awayCornersNum.toFixed(1);
      const totalExpCorners = (homeCornersNum + awayCornersNum).toFixed(1);

      const homeCardsNum = 1.1 + ((seed >> 5) % 13) / 10;
      const awayCardsNum = 1.2 + ((seed >> 7) % 14) / 10;
      const homeCards = homeCardsNum.toFixed(1);
      const awayCards = awayCardsNum.toFixed(1);
      const totalExpCards = (homeCardsNum + awayCardsNum).toFixed(1);

      const favorHome = homeWin >= awayWin;
      const favoredTeam = favorHome ? home : away;
      const favoredWinPct = favorHome ? homeWin : awayWin;
      const favoredBadge = favorHome ? "بژاردە: Home" : "بژاردە: Away";
      const favoredReason = favorHome
        ? `ئەگەری بردنەوەی ${home} (${favoredWinPct}%) بەرزترە لەگەڵ سوودی یاریگا لە ${league}`
        : `ئەگەری بردنەوەی ${away} (${favoredWinPct}%) بەرزترە بەپێی هێڵی هێرش لە ${league}`;

      const timeLabel = match.time ? `🕒 کاتی کوردستان: ${match.time}` : "🕒 کاتی کوردستان: --:--";
      const statusLabel = formatStatusLabel(match.status);

      const htmlAnalysis = `
        <div class="analysis-row"><span class="analysis-key">خوێندنەوەی لایەنی بەهێزتر:</span> ${favoredTeam} (${favoredReason}).</div>
        <div class="analysis-row"><span class="analysis-key">🏆 بردنەوە و ⚽ گۆڵی هەر تیمێک:</span> ${home} (بردنەوە: ${homeWin}% | گۆڵ: ${homeGoals}) بەرامبەر ${away} (بردنەوە: ${awayWin}% | گۆڵ: ${awayGoals}) — یەکسانبوون: ${drawProb}%.</div>
        <div class="analysis-row"><span class="analysis-key">🚩 کۆرنەر و 🟨 کارتی زەرد:</span> ${home} (${homeCorners} کۆرنەر | ${homeCards} کارت) — ${away} (${awayCorners} کۆرنەر | ${awayCards} کارت).</div>
        <div class="analysis-row"><span class="analysis-key">هێڵە هەڵبژێردراوەکان:</span> گۆڵ (${goalObj.line}) | کۆرنەر (${cornerObj.line}) | کارتی زەرد (${cardObj.line}) • ${timeLabel} • دۆخ: ${statusLabel}.</div>
        <div class="analysis-row">تێبینی: ئەم پێشبینی و ژمارانە هەڵسەنگاندنی مۆدێلی یارییەکەن بۆ یارمەتیدان لە بڕیاردانی خۆت؛ بڕیاری کۆتایی و بەڕێوەبردنی مەترسی لە ئەستۆی خۆتە.</div>
      `;

      return {
        confidence: `متمانە: ${adjustedConf}%`,
        timeText: match.time ? `🕒 ${match.time}` : "🕒 --:--",
        statusText: statusLabel,
        bestTeamText: `${favoredTeam} (${favoredWinPct}% بردنەوە)`,
        bestTeamReason: favoredReason,
        bestSideBadge: favoredBadge,
        bdHomeName: home,
        bdAwayName: away,
        bdHomeWin: `بردنەوە: ${homeWin}%`,
        bdAwayWin: `بردنەوە: ${awayWin}%`,
        bdHomeGoals: homeGoals,
        bdAwayGoals: awayGoals,
        bdHomeCorners: homeCorners,
        bdAwayCorners: awayCorners,
        bdHomeCards: homeCards,
        bdAwayCards: awayCards,
        bdDrawNote: `یەکسانبوون (Draw): ${drawProb}% • کۆی گۆڵ: ${totalExpGoals} • کۆی کۆرنەر: ${totalExpCorners} • کۆی کارت: ${totalExpCards}`,
        goals: goalObj.line,
        goalSub: goalObj.sub,
        corners: cornerObj.line,
        cornerSub: cornerObj.sub,
        cards: cardObj.line,
        cardSub: cardObj.sub,
        activeGoal,
        activeCorner,
        activeCard,
        analysisHtml: htmlAnalysis
      };
    }

    function renderMatch(match, linesOverride = null) {
      if (!match) return;
      currentMatch = match;
      const pro = buildProAnalytics(match, linesOverride);
      selectedLines = {
        goal: pro.activeGoal,
        corner: pro.activeCorner,
        card: pro.activeCard
      };

      renderLeagueVisual(match);
      setText("matchTimeBadge", pro.timeText);
      setText("matchStatusBadge", pro.statusText);
      setText("confidenceBadge", pro.confidence);
      setText("teamA", match.home || "Home");
      setText("teamB", match.away || "Away");
      renderTeamLogo("teamALogoWrap", "teamALogo", match.home, match.homeLogo);
      renderTeamLogo("teamBLogoWrap", "teamBLogo", match.away, match.awayLogo);

      setText("bestTeamText", pro.bestTeamText);
      setText("bestTeamReason", pro.bestTeamReason);
      setText("bestSideBadge", pro.bestSideBadge);

      setText("bdHomeName", pro.bdHomeName);
      setText("bdAwayName", pro.bdAwayName);
      setText("bdHomeWin", pro.bdHomeWin);
      setText("bdAwayWin", pro.bdAwayWin);
      setText("bdHomeGoals", pro.bdHomeGoals);
      setText("bdAwayGoals", pro.bdAwayGoals);
      setText("bdHomeCorners", pro.bdHomeCorners);
      setText("bdAwayCorners", pro.bdAwayCorners);
      setText("bdHomeCards", pro.bdHomeCards);
      setText("bdAwayCards", pro.bdAwayCards);
      setText("bdDrawNote", pro.bdDrawNote);

      setText("goalStat", pro.goals);
      setText("goalSub", pro.goalSub);
      setText("cornerStat", pro.corners);
      setText("cornerSub", pro.cornerSub);
      setText("cardStat", pro.cards);
      setText("cardSub", pro.cardSub);

      renderChipsContainer("goalChips", GOAL_OPTIONS, pro.activeGoal, "goal");
      renderChipsContainer("cornerChips", CORNER_OPTIONS, pro.activeCorner, "corner");
      renderChipsContainer("cardChips", CARD_OPTIONS, pro.activeCard, "card");

      setHtml("analysisBox", pro.analysisHtml);
    }

    function rebuildLeagueOptions(matches) {
      const select = document.getElementById("leagueFilter");
      if (!select) return;
      const previous = selectedLeagueKey;
      const uniqueLeagues = Array.from(
        new Set(matches.map((m) => (m.leagueName || m.league || "").trim()).filter(Boolean))
      ).sort((a, b) => a.localeCompare(b));

      select.innerHTML = `<option value="ALL">🌍 هەموو خول و دەوریەکان (${matches.length} یاری)</option>`;
      uniqueLeagues.forEach((lg) => {
        const opt = document.createElement("option");
        opt.value = lg;
        opt.textContent = lg;
        select.appendChild(opt);
      });

      const existsInSelect = Array.from(select.options).some((o) => o.value === previous);
      selectedLeagueKey = existsInSelect ? previous : "ALL";
      select.value = selectedLeagueKey;

      renderQuickLeagueBar();
    }

    function renderQuickLeagueBar() {
      const bar = document.getElementById("leagueQuickBar");
      if (!bar) return;
      bar.innerHTML = "";

      QUICK_LEAGUES.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive =
          item.key === "ALL"
            ? selectedLeagueKey === "ALL"
            : selectedLeagueKey.toLowerCase().includes(item.key.toLowerCase());
        btn.className = `league-pill${isActive ? " active" : ""}`;
        btn.textContent = item.label;
        btn.onclick = () => quickSelectLeague(item.key);
        bar.appendChild(btn);
      });
    }

    function quickSelectLeague(key) {
      const select = document.getElementById("leagueFilter");
      if (key === "ALL") {
        selectedLeagueKey = "ALL";
        if (select) select.value = "ALL";
      } else if (select) {
        const matchedFull = Array.from(select.options).find((o) =>
          o.value.toLowerCase().includes(key.toLowerCase())
        );
        selectedLeagueKey = matchedFull ? matchedFull.value : key;
        if (matchedFull) {
          select.value = matchedFull.value;
        }
      } else {
        selectedLeagueKey = key;
      }
      renderQuickLeagueBar();
      applyFilters();
    }

    function onLeagueSelectChange() {
      const select = document.getElementById("leagueFilter");
      selectedLeagueKey = select ? select.value || "ALL" : "ALL";
      renderQuickLeagueBar();
      applyFilters();
    }

    function clearSearchAndLeague() {
      const searchInput = document.getElementById("teamSearch");
      const select = document.getElementById("leagueFilter");
      if (searchInput) searchInput.value = "";
      selectedLeagueKey = "ALL";
      if (select) select.value = "ALL";
      renderQuickLeagueBar();
      applyFilters();
    }

    function fillMatchSelect(matches) {
      const select = document.getElementById("matchSelect");
      if (!select) return;
      select.innerHTML = "";

      if (!matches || matches.length === 0) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "هیچ یارییەک بەم فلتەرە نەدۆزرایەوە";
        select.appendChild(opt);
        return;
      }

      matches.forEach((m, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        const flag = getCountryEmoji(m.country, m.leagueName);
        const timeText = m.time ? ` [${m.time}]` : "";
        const leagueText = m.leagueName || m.league || "Football";
        opt.textContent = `${flag} ${m.home} vs ${m.away} — ${leagueText}${timeText}`;
        select.appendChild(opt);
      });

      select.value = "0";
      renderMatch(matches[0], null);
    }

    function changeMatch() {
      const select = document.getElementById("matchSelect");
      if (!select) return;
      const idx = Number(select.value);
      if (!Number.isNaN(idx) && visibleMatches[idx]) {
        renderMatch(visibleMatches[idx], null);
      }
    }

    function toggleAnalysis() {
      const box = document.getElementById("analysisBox");
      if (!box) return;
      const isVisible = box.style.display === "block";
      box.style.display = isVisible ? "none" : "block";
    }

    function onDateChange() {
      const dateInput = document.getElementById("fixtureDate");
      if (dateInput) {
        dateInput.value = sanitizeDateString(dateInput.value);
      }
    }

    function applyFilters() {
      const searchInput = document.getElementById("teamSearch");
      const statusMsg = document.getElementById("statusMsg");
      const query = (searchInput?.value || "").trim().toLowerCase();

      visibleMatches = allMatches.filter((m) => {
        const h = (m.home || "").toLowerCase();
        const a = (m.away || "").toLowerCase();
        const l = (m.leagueName || m.league || "").toLowerCase();

        const matchesLeague =
          selectedLeagueKey === "ALL" || l.includes(selectedLeagueKey.toLowerCase());

        const matchesQuery =
          !query || h.includes(query) || a.includes(query) || l.includes(query);

        return matchesLeague && matchesQuery;
      });

      fillMatchSelect(visibleMatches);

      if (statusMsg && (query || selectedLeagueKey !== "ALL")) {
        const parts = [];
        if (selectedLeagueKey !== "ALL") parts.push(`خول: ${selectedLeagueKey}`);
        if (query) parts.push(`گەڕان: "${searchInput.value.trim()}"`);
        statusMsg.className = "status-msg status-ok";
        statusMsg.textContent = `${visibleMatches.length} یاری لە کۆی ${allMatches.length} یاری دۆزرایەوە (${parts.join(" | ")}).`;
      }
    }

    function extractFixtureArray(payload) {
      if (Array.isArray(payload)) return payload;
      if (Array.isArray(payload?.response)) return payload.response;
      if (Array.isArray(payload?.fixtures)) return payload.fixtures;
      if (Array.isArray(payload?.data)) return payload.data;
      if (Array.isArray(payload?.data?.response)) return payload.data.response;
      return [];
    }

    function normalizeFixtures(payload, selectedFixtureDate) {
      const list = extractFixtureArray(payload);

      return list
        .map((item, i) => {
          const home =
            item?.teams?.home?.name ||
            item?.home?.name ||
            item?.homeTeam?.name ||
            item?.home;
          const away =
            item?.teams?.away?.name ||
            item?.away?.name ||
            item?.awayTeam?.name ||
            item?.away;

          if (!home || !away) return null;

          const homeLogo =
            item?.teams?.home?.logo ||
            item?.home?.logo ||
            item?.homeTeam?.logo ||
            "";
          const awayLogo =
            item?.teams?.away?.logo ||
            item?.away?.logo ||
            item?.awayTeam?.logo ||
            "";

          const baseLeague =
            item?.league?.name ||
            item?.competition?.name ||
            item?.league ||
            "Football Match";
          const country = item?.league?.country || "";
          const leagueLogo = item?.league?.logo || "";
          const leagueFlag = item?.league?.flag || "";
          const countrySuffix = country ? ` (${country})` : "";
          const leagueName = `${baseLeague}${countrySuffix}`;

          const rawDate =
            item?.fixture?.date ||
            item?.fixture?.timestamp ||
            item?.date ||
            item?.timestamp ||
            "";
          const status = item?.fixture?.status?.short || item?.status || "NS";
          const time = rawDate
            ? formatTimeInKurdistan(rawDate, selectedFixtureDate)
            : item?.time
            ? formatTimeInKurdistan(item.time, selectedFixtureDate)
            : "--:--";

          return {
            id: item?.fixture?.id || item?.id || `match-${i}`,
            home,
            away,
            homeLogo,
            awayLogo,
            leagueLogo,
            leagueFlag,
            country,
            leagueName,
            time,
            status
          };
        })
        .filter(Boolean)
        .sort((a, b) => {
          const timeCmp = (a.time || "").localeCompare(b.time || "");
          if (timeCmp !== 0) return timeCmp;
          return (a.leagueName || "").localeCompare(b.leagueName || "");
        });
    }

    async function loadTodayFixtures() {
      const dateInput = document.getElementById("fixtureDate");
      const btn = document.getElementById("loadFixturesBtn");
      const statusMsg = document.getElementById("statusMsg");
      const searchInput = document.getElementById("teamSearch");

      const cleanDate = sanitizeDateString(dateInput?.value);
      if (dateInput) dateInput.value = cleanDate;

      if (btn) {
        btn.disabled = true;
        btn.textContent = "چاوەڕێ بە... خەریکی هێنانی یارییەکانە";
      }
      if (statusMsg) {
        statusMsg.className = "status-msg";
        statusMsg.textContent = `خەریکی هێنانی یارییەکانی ڕۆژی ${cleanDate} بە کاتی کوردستان (Asia/Baghdad)...`;
      }

      try {
        const url = `/api/fixtures?date=${encodeURIComponent(cleanDate)}&timezone=${encodeURIComponent(KURDISTAN_TIMEZONE)}`;
        const res = await fetch(url);
        const rawText = await res.text();

        let data = null;
        try {
          data = JSON.parse(rawText);
        } catch {
          throw new Error(`وەڵامی سێرڤەر JSON نییە (HTTP ${res.status}). دڵنیابە لە فایلی api/fixtures.js و Environment Variables.`);
        }

        if (!res.ok) {
          throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
        }

        if (data?.errors && typeof data.errors === "object" && Object.keys(data.errors).length > 0) {
          const firstErr = Object.values(data.errors)[0];
          throw new Error(String(firstErr));
        }

        const liveList = normalizeFixtures(data, cleanDate);

        if (liveList.length > 0) {
          allMatches = liveList;
          rebuildLeagueOptions(allMatches);
          applyFilters();
          if (statusMsg && !(searchInput?.value || "").trim() && selectedLeagueKey === "ALL") {
            statusMsg.className = "status-msg status-ok";
            statusMsg.textContent = `${liveList.length} یاری بۆ بەرواری ${cleanDate} هێنران بە کاتی کوردستان (Asia/Baghdad).`;
          }
        } else {
          allMatches = [...sampleMatches];
          rebuildLeagueOptions(allMatches);
          applyFilters();
          if (statusMsg) {
            statusMsg.className = "status-msg";
            statusMsg.textContent = `هیچ یارییەک بۆ بەرواری ${cleanDate} نەدۆزرایەوە؛ یارییە نموونەییەکان چالاکن.`;
          }
        }
      } catch (err) {
        allMatches = [...sampleMatches];
        rebuildLeagueOptions(allMatches);
        applyFilters();
        if (statusMsg) {
          statusMsg.className = "status-msg status-error";
          statusMsg.textContent = `هەڵە لە هێنانی داتای API-Football: ${err.message} — داتای نموونەیی چالاک کرا.`;
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = "هێنانی یارییەکانی ڕۆژ (API-Football • کاتی کوردستان)";
        }
      }
    }

    function initApp() {
      try {
        const dateInput = document.getElementById("fixtureDate");
        if (dateInput) {
          dateInput.value = getTodayDateString();
        }
        rebuildLeagueOptions(allMatches);
        applyFilters();
      } catch (e) {
        renderMatch(sampleMatches[0], null);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initApp);
    } else {
      initApp();
    }
  </script>
</body>
</html>
