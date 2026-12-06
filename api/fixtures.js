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
