const HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>لقطة | Laqta — Asadi Cinema (v19)</title>
  <style>
    :root {
      --bg: #08090d; --surface: #11141c; --surface-2: #181c26; --surface-3: #222736;
      --ink: #f5f7fb; --muted: #9aa3b5; --line: rgba(255, 255, 255, 0.12);
      --gold: #f5b700; --gold-ink: #08090d; --gold-soft: rgba(245, 183, 0, 0.16);
      --danger: #ef4444; --radius-lg: 20px; --radius-md: 14px; --radius-sm: 10px;
    }
    body.light {
      --bg: #f2f4f8; --surface: #ffffff; --surface-2: #eaedf3; --surface-3: #dde3ee;
      --ink: #11141c; --muted: #586174; --line: rgba(17, 20, 28, 0.14); --gold-soft: rgba(212, 150, 0, 0.14);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; min-width: 0; -webkit-tap-highlight-color: transparent; }
    html, body { max-width: 100%; overflow-x: clip; }
    body { min-height: 100dvh; background: var(--bg); color: var(--ink); font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif; line-height: 1.55; padding-bottom: 96px; }
    button, input, select, textarea { font: inherit; color: inherit; }
    button, [role="button"] { background: none; border: 0; cursor: pointer; touch-action: manipulation; user-select: none; -webkit-user-select: none; }
    .topbar { position: sticky; top: 0; z-index: 60; background: var(--bg); border-bottom: 1px solid var(--line); }
    .topbar-inner { max-width: 1240px; margin: 0 auto; padding: 10px 14px; display: flex; flex-direction: column; gap: 10px; }
    .top-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand-mark { background: var(--gold); color: var(--gold-ink); font-weight: 900; font-size: 16px; padding: 4px 11px; border-radius: 10px; }
    .brand-meta strong { display: block; font-size: 13px; font-weight: 900; }
    .brand-meta span { display: block; font-size: 10px; color: var(--muted); font-weight: 800; }
    .top-actions { display: flex; gap: 6px; }
    .pill { padding: 8px 13px; border-radius: 999px; background: var(--surface-2); border: 1px solid var(--line); font-size: 12px; font-weight: 800; white-space: nowrap; min-height: 36px; }
    .cat-bar { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
    .cat-btn { padding: 7px 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); color: var(--muted); font-size: 12px; font-weight: 800; white-space: nowrap; min-height: 34px; }
    .cat-btn.active { background: var(--gold); color: var(--gold-ink); border-color: transparent; }
    .wrap { max-width: 1240px; margin: 0 auto; padding: 14px; display: flex; flex-direction: column; gap: 24px; }
    .hero { border-radius: var(--radius-lg); border: 1px solid var(--line); padding: 22px 18px; background: linear-gradient(155deg, var(--surface-2) 0%, var(--surface) 65%, var(--bg) 100%); display: flex; flex-direction: column; gap: 10px; }
    .badges { display: flex; flex-wrap: wrap; gap: 6px; }
    .badge { padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 900; white-space: nowrap; }
    .badge-gold { background: var(--gold); color: var(--gold-ink); }
    .badge-live { background: var(--danger); color: #fff; }
    .badge-soft { background: var(--surface-3); border: 1px solid var(--line); color: var(--ink); }
    .hero h1 { font-size: clamp(24px, 5vw, 38px); font-weight: 900; line-height: 1.15; }
    .hero p { font-size: 13px; color: var(--muted); max-width: 60ch; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
    .btn-gold { background: var(--gold); color: var(--gold-ink); padding: 10px 18px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 900; min-height: 40px; }
    .btn-soft { background: var(--surface-2); border: 1px solid var(--line); padding: 10px 16px; border-radius: var(--radius-sm); font-size: 13px; font-weight: 800; min-height: 40px; }
    .dots { display: flex; gap: 6px; margin-top: 4px; }
    .dot { width: 22px; height: 6px; border-radius: 999px; background: var(--surface-3); }
    .dot.active { width: 34px; background: var(--gold); }
    .sec-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
    .sec-head h2 { font-size: 18px; font-weight: 900; }
    .sec-tag { font-size: 11px; font-weight: 900; color: var(--gold); }
    .rail { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 6px; }
    .rank-card { flex: 0 0 185px; min-height: 156px; border-radius: var(--radius-md); border: 1px solid var(--line); padding: 14px; position: relative; display: flex; flex-direction: column; justify-content: space-between; text-align: right; color: #fff; overflow: hidden; }
    .rank-num { position: absolute; left: 10px; bottom: 8px; font-size: 40px; font-weight: 900; line-height: 1; color: rgba(245, 183, 0, 0.24); pointer-events: none; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    @media (min-width: 720px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; } }
    .card { min-height: 170px; border-radius: var(--radius-md); border: 1px solid var(--line); padding: 12px; display: flex; flex-direction: column; justify-content: space-between; text-align: right; color: #fff; }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; width: 100%; }
    .card-title { font-size: 14px; font-weight: 900; line-height: 1.25; }
    .card-sub { font-size: 11px; color: rgba(255, 255, 255, 0.82); margin-top: 2px; }
    .toolbar { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 10px; margin-bottom: 10px; }
    @media (max-width: 640px) { .toolbar { grid-template-columns: 1fr 1fr; } .toolbar .input { grid-column: 1 / -1; } }
    .input, .select { background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 9px 12px; font-size: 13px; min-height: 40px; }
    .admin { display: none; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 16px; }
    .admin.open { display: block; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; margin-bottom: 10px; }
    .admin-item { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 9px 12px; margin-top: 8px; font-size: 13px; }
    .admin-meta { flex: 1 1 220px; }
    .admin-url { flex: 1 1 220px; min-height: 36px; padding: 6px 10px; font-size: 12px; }
    .admin-actions { display: flex; gap: 6px; flex-wrap: wrap; }
    .dock { position: fixed; left: 10px; right: 10px; bottom: calc(8px + env(safe-area-inset-bottom)); z-index: 70; max-width: 520px; margin: 0 auto; background: var(--surface); border: 1px solid var(--line); border-radius: 20px; padding: 6px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
    .dock button { padding: 8px 4px; border-radius: 14px; font-size: 12px; font-weight: 800; color: var(--muted); display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 48px; }
    .dock button.active { background: var(--gold-soft); color: var(--gold); }
    .modal { position: fixed; inset: 0; z-index: 100; display: none; align-items: center; justify-content: center; padding: 14px; background: rgba(0, 0, 0, 0.9); }
    .modal.open { display: flex; }
    .dialog { width: 100%; max-width: 760px; max-height: 90dvh; overflow-y: auto; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 16px; }
    .dialog-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
    .close-btn { width: 38px; height: 38px; border-radius: 50%; background: var(--surface-2); font-weight: 900; flex-shrink: 0; }
    .stage { position: relative; width: 100%; aspect-ratio: 16 / 9; border-radius: var(--radius-md); overflow: hidden; background: #050608; border: 1px solid var(--line); }
    .stage video, .stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .stage video.hidden { display: none; }
    .caption { position: absolute; left: 10%; right: 10%; bottom: 8%; z-index: 4; text-align: center; background: rgba(0, 0, 0, 0.8); border: 1px solid rgba(245, 183, 0, 0.35); border-radius: 10px; padding: 6px 10px; font-size: 12px; font-weight: 800; color: #fff; pointer-events: none; }
    .seek { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 8px; margin-top: 10px; direction: ltr; font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
    .seek input[type="range"] { width: 100%; accent-color: var(--gold); }
    .player-bar { display: flex; align-items: center; gap: 6px; margin-top: 10px; background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--radius-md); padding: 8px; overflow-x: auto; }
    .player-bar > * { flex-shrink: 0; }
    .episodes { display: grid; grid-template-columns: repeat(auto-fill, minmax(145px, 1fr)); gap: 8px; margin-top: 12px; }
    .ep-btn { background: var(--surface-2); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 9px 10px; font-size: 12px; font-weight: 800; text-align: right; }
    .ep-btn.active { border-color: var(--gold); color: var(--gold); }
    footer { text-align: center; color: var(--muted); font-size: 12px; padding: 8px 0; }
    .toast { position: fixed; left: 50%; bottom: 88px; z-index: 140; transform: translateX(-50%); background: var(--surface-3); border: 1px solid var(--line); padding: 8px 16px; border-radius: 999px; font-size: 12px; font-weight: 800; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
    .toast.show { opacity: 1; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="top-row">
        <div class="brand">
          <div class="brand-mark">لقطة</div>
          <div class="brand-meta"><strong>Laqta OTT</strong><span>ASADI CINEMA</span></div>
        </div>
        <div class="top-actions">
          <button class="pill" id="themeBtn" type="button">فاتح</button>
          <button class="pill" id="adminBtn" type="button">الإدارة</button>
        </div>
      </div>
      <nav class="cat-bar" id="catBar" aria-label="أقسام المنصة">
        <button class="cat-btn active" data-type="all" type="button">الرئيسية</button>
        <button class="cat-btn" data-type="live" type="button">مباشر</button>
        <button class="cat-btn" data-type="sports" type="button">رياضة</button>
        <button class="cat-btn" data-type="movie" type="button">أفلام</button>
        <button class="cat-btn" data-type="series" type="button">مسلسلات</button>
        <button class="cat-btn" data-type="favs" type="button">قائمتي</button>
      </nav>
    </div>
  </header>

  <main class="wrap">
    <section class="hero" id="hero">
      <div class="badges">
        <span class="badge badge-gold" id="heroQuality">4K</span>
        <span class="badge badge-live" id="heroLive" style="display:none;">LIVE</span>
        <span class="badge badge-soft" id="heroMeta">فيلم • 2026</span>
      </div>
      <h1 id="heroTitle">Harry Potter 4K</h1>
      <p id="heroDesc">منصة لقطة للأفلام والمسلسلات والبث الرياضي المباشر.</p>
      <div class="hero-actions">
        <button class="btn-gold" id="heroPlay" type="button">▶ تشغيل</button>
        <button class="btn-soft" id="heroDetails" type="button">التفاصيل والحلقات</button>
      </div>
      <div class="dots" id="heroDots"></div>
    </section>

    <section>
      <div class="sec-head"><h2>أفضل 10 أعمال في العراق</h2><span class="sec-tag">TOP 10</span></div>
      <div class="rail" id="top10Rail"></div>
    </section>

    <section id="catalogSection">
      <div class="sec-head"><h2 id="catalogTitle">المكتبة والبث</h2><span class="sec-tag" id="catalogCount">0 أعمال</span></div>
      <div class="toolbar">
        <input class="input" id="searchInput" type="search" placeholder="ابحث عن فيلم، مسلسل، قناة مباشرة أو رياضة..." />
        <select class="select" id="sortSelect" aria-label="الترتيب">
          <option value="default">الترتيب الافتراضي</option>
          <option value="rating">الأعلى تقييماً</option>
          <option value="year">الأحدث</option>
        </select>
        <button class="pill" id="restoreBtn" type="button">استعادة المكتبة</button>
      </div>
      <div class="grid" id="catalogGrid"></div>
    </section>

    <section class="admin" id="adminPanel">
      <div class="sec-head">
        <h2>إدارة المكتبة والبث (PIN: 2468)</h2>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-gold" id="importChannelsBtn" type="button">+ إضافة 16 قناة</button>
          <button class="pill" id="cleanBeinBtn" type="button">تنظيف beIN</button>
          <button class="pill" id="seedAdminBtn" type="button">استعادة الافتراضي</button>
          <button class="pill" id="closeAdminBtn" type="button">إغلاق</button>
        </div>
      </div>
      <form id="addForm">
        <div class="form-grid">
          <input class="input" id="fTitle" placeholder="العنوان" required />
          <select class="select" id="fType">
            <option value="movie">فيلم</option>
            <option value="series">مسلسل</option>
            <option value="live">مباشر</option>
            <option value="sports">رياضة</option>
          </select>
          <input class="input" id="fSeason" type="number" min="1" value="1" placeholder="الموسم" />
          <input class="input" id="fEpisodes" type="number" min="0" max="40" value="3" placeholder="عدد الحلقات" />
          <input class="input" id="fRating" type="number" step="0.1" min="0" max="10" value="8.6" />
          <input class="input" id="fUrl" placeholder="رابط بث MP4 أو m3u8 (اختياري)" />
        </div>
        <div class="form-grid">
          <input class="input" id="fDesc" placeholder="وصف مختصر" />
          <button class="btn-gold" type="submit">إضافة للمنصة</button>
        </div>
      </form>
      <div id="adminList"></div>
    </section>

    <footer>لقطة | Laqta — Asadi Cinema • حقوق <strong>منتظر الاسدي</strong></footer>
  </main>

  <nav class="dock" id="dock" aria-label="التنقل السفلي">
    <button class="active" data-dock="home" type="button">🏠<span>الرئيسية</span></button>
    <button data-dock="search" type="button">🔍<span>بحث</span></button>
    <button data-dock="more" type="button">☰<span>المزيد</span></button>
  </nav>

  <div class="modal" id="detailsModal" role="dialog" aria-modal="true">
    <div class="dialog">
      <div class="dialog-head">
        <div><h3 id="dTitle" style="font-size:20px;font-weight:900;"></h3><div id="dMeta" style="font-size:12px;color:var(--muted);margin-top:3px;"></div></div>
        <button class="close-btn" id="closeDetailsBtn" type="button">✕</button>
      </div>
      <p id="dDesc" style="font-size:13px;color:var(--muted);margin-bottom:12px;"></p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-gold" id="dPlay" type="button">▶ تشغيل</button>
        <button class="btn-soft" id="dFav" type="button">+ قائمتي</button>
      </div>
      <div id="dEpisodes"></div>
    </div>
  </div>

  <div class="modal" id="playerModal" role="dialog" aria-modal="true">
    <div class="dialog">
      <div class="dialog-head">
        <div><h3 id="pTitle" style="font-size:17px;font-weight:900;"></h3><div id="pMeta" style="font-size:11px;color:var(--muted);"></div></div>
        <button class="close-btn" id="closePlayerBtn" type="button">✕</button>
      </div>
      <div class="stage">
        <video id="videoEl" class="hidden" controls playsinline></video>
        <canvas id="stageCanvas" width="960" height="540"></canvas>
        <div class="caption" id="captionEl">ترجمة عربية مفعّلة — منصة لقطة</div>
      </div>
      <div class="seek" id="seekRow">
        <span id="timeCur">00:00</span>
        <input id="seekRange" type="range" min="0" max="180" value="0" />
        <span id="timeDur">03:00</span>
      </div>
      <div class="player-bar">
        <button class="btn-gold" id="togglePlayBtn" type="button">⏸ إيقاف</button>
        <select class="select" id="qualitySelect" aria-label="الجودة">
          <option value="4K">4K</option>
          <option value="1080p FHD" selected>1080p FHD</option>
          <option value="720p HD">720p HD</option>
        </select>
        <select class="select" id="subSelect" aria-label="الترجمة">
          <option value="ar">العربية</option>
          <option value="en">English</option>
          <option value="off">بدون ترجمة</option>
        </select>
        <button class="btn-soft" id="localFileBtn" type="button">MP4 محلي</button>
        <span class="badge badge-gold" id="pctBadge">0%</span>
      </div>
      <input id="localFileInput" type="file" accept="video/mp4,video/*" hidden />
    </div>
  </div>

  <div class="modal" id="pinModal" role="dialog" aria-modal="true">
    <div class="dialog" style="max-width:340px;">
      <div class="dialog-head">
        <h3 style="font-size:17px;font-weight:900;">رمز الإدارة</h3>
        <button class="close-btn" id="closePinBtn" type="button">✕</button>
      </div>
      <form id="pinForm" style="display:flex;flex-direction:column;gap:10px;">
        <input class="input" id="pinInput" type="password" inputmode="numeric" placeholder="أدخل الرمز (2468)" required />
        <button class="btn-gold" type="submit">دخول</button>
      </form>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script src="https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js"></script>
  <script>
  (function () {
    const PREFIX = "laqta_v19_";
    const PIN = "2468";
    const mem = Object.create(null);
    let storageOk = true;

    const SEED = [
      { id: "live-1", title: "لقطة مباشر 1", type: "live", genre: "مباشر", year: 2026, rating: 9.0, quality: "4K", isLive: true, url: "", desc: "قناة بث مباشر مستمر مع مشغّل مدمج.", bg: "linear-gradient(145deg,#3a1216,#0b0d12)", episodes: [] },
      { id: "sports-cup", title: "كأس النخبة — مباشر", type: "sports", genre: "رياضة", year: 2026, rating: 8.9, quality: "4K", isLive: true, url: "", desc: "تغطية رياضية مباشرة ضمن قسم الرياضة.", bg: "linear-gradient(145deg,#3b2606,#0c0e14)", episodes: [] },
      { id: "mobland", title: "Mobland", type: "series", genre: "دراما وإثارة", year: 2026, rating: 8.6, quality: "4K", isLive: false, url: "", desc: "مسلسل متكامل بمواسم وحلقات.", bg: "linear-gradient(145deg,#2b2112,#0d1017)", episodes: [{ season: 1, num: 1, title: "م1 • الحلقة 1", url: "" }, { season: 1, num: 2, title: "م1 • الحلقة 2", url: "" }] },
      { id: "dexter-res", title: "Dexter: Resurrection", type: "series", genre: "غموض", year: 2025, rating: 8.8, quality: "4K", isLive: false, url: "", desc: "فصل جديد من حلقات الإثارة.", bg: "linear-gradient(145deg,#13253a,#0b0e14)", episodes: [{ season: 1, num: 1, title: "م1 • الحلقة 1", url: "" }] },
      { id: "hp-4k", title: "Harry Potter 4K", type: "movie", genre: "مغامرة", year: 2026, rating: 7.9, quality: "4K", isLive: false, url: "", desc: "مغامرة سينمائية داخل مكتبة لقطة.", bg: "linear-gradient(145deg,#331922,#0b0d12)", episodes: [] },
      { id: "little-women", title: "Little Women", type: "movie", genre: "دراما", year: 2019, rating: 7.8, quality: "1080p FHD", isLive: false, url: "", desc: "دراما كلاسيكية بترجمة عربية.", bg: "linear-gradient(145deg,#272219,#0c0e13)", episodes: [] }
    ];

    const EXTRA_CHANNELS = [
      { id: "live-2", title: "لقطة مباشر 2", type: "live", genre: "مباشر", year: 2026, rating: 8.7, quality: "4K", isLive: true, url: "", desc: "قناة بث مباشر إضافية للأخبار والتغطيات.", bg: "linear-gradient(145deg,#3b1118,#0b0d12)", episodes: [] },
      { id: "sports-1", title: "لقطة رياضة 1", type: "sports", genre: "رياضة", year: 2026, rating: 8.9, quality: "4K", isLive: true, url: "", desc: "بث مباشر للمباريات والبطولات الكبرى.", bg: "linear-gradient(145deg,#3b2606,#0c0e14)", episodes: [] },
      { id: "sports-2", title: "لقطة رياضة 2", type: "sports", genre: "رياضة", year: 2026, rating: 8.5, quality: "1080p FHD", isLive: true, url: "", desc: "قناة رياضية ثانية للاستوديوهات والإعادات.", bg: "linear-gradient(145deg,#132c1d,#0b0e13)", episodes: [] },
      { id: "live-cinema", title: "لقطة سينما", type: "live", genre: "أفلام مباشر", year: 2026, rating: 8.8, quality: "4K", isLive: true, url: "", desc: "بث سينمائي متواصل لباقة أفلام لقطة.", bg: "linear-gradient(145deg,#2a1938,#0b0d12)", episodes: [] },
      { id: "live-drama", title: "لقطة دراما", type: "live", genre: "مسلسلات مباشر", year: 2026, rating: 8.4, quality: "1080p FHD", isLive: true, url: "", desc: "قناة عرض متواصل للمسلسلات العربية والعالمية.", bg: "linear-gradient(145deg,#2d1d12,#0c0e13)", episodes: [] },
      { id: "live-kids", title: "لقطة عائلة", type: "live", genre: "عائلي", year: 2026, rating: 8.3, quality: "1080p FHD", isLive: true, url: "", desc: "بث مباشر مخصص للأسرة والترفيه.", bg: "linear-gradient(145deg,#12293a,#0b0d12)", episodes: [] }
    ];

    const MORE_CHANNELS = [
      { id: "iq-live", title: "بغداد مباشر", type: "live", genre: "مباشر", year: 2026, rating: 8.8, quality: "4K", isLive: true, url: "", desc: "تغطيات محلية وأحداث يومية مباشرة.", bg: "linear-gradient(145deg,#381512,#0b0d12)", episodes: [] },
      { id: "rafidain-news", title: "الرافدين إخبارية", type: "live", genre: "أخبار", year: 2026, rating: 8.5, quality: "1080p FHD", isLive: true, url: "", desc: "نشرة أخبار مستمرة ومتابعات عاجلة.", bg: "linear-gradient(145deg,#172438,#0b0e13)", episodes: [] },
      { id: "sports-3", title: "لقطة رياضة 3", type: "sports", genre: "رياضة", year: 2026, rating: 8.4, quality: "1080p FHD", isLive: true, url: "", desc: "مباريات وتغطيات رياضية إضافية.", bg: "linear-gradient(145deg,#143022,#0b0e13)", episodes: [] },
      { id: "sports-4", title: "لقطة رياضة 4", type: "sports", genre: "رياضة", year: 2026, rating: 8.2, quality: "720p HD", isLive: true, url: "", desc: "متابعة نتائج وإعادات المباريات.", bg: "linear-gradient(145deg,#352509,#0c0e14)", episodes: [] },
      { id: "live-action", title: "لقطة أكشن", type: "live", genre: "أفلام مباشر", year: 2026, rating: 8.9, quality: "4K", isLive: true, url: "", desc: "بث متواصل لأفلام الأكشن والمغامرة.", bg: "linear-gradient(145deg,#3a1219,#0b0d12)", episodes: [] },
      { id: "live-comedy", title: "لقطة كوميديا", type: "live", genre: "ترفيه", year: 2026, rating: 8.3, quality: "1080p FHD", isLive: true, url: "", desc: "عروض كوميدية وحلقات خفيفة.", bg: "linear-gradient(145deg,#33290e,#0c0e13)", episodes: [] },
      { id: "live-doc", title: "لقطة وثائقي", type: "live", genre: "وثائقي", year: 2026, rating: 9.0, quality: "4K", isLive: true, url: "", desc: "أفلام وثائقية عن الطبيعة والتاريخ.", bg: "linear-gradient(145deg,#102d33,#0b0d12)", episodes: [] },
      { id: "live-anime", title: "لقطة أنمي", type: "live", genre: "أنمي", year: 2026, rating: 8.7, quality: "1080p FHD", isLive: true, url: "", desc: "بث مستمر لحلقات الأنمي.", bg: "linear-gradient(145deg,#2a163b,#0b0d12)", episodes: [] },
      { id: "live-music", title: "لقطة طرب وشرقي", type: "live", genre: "موسيقى", year: 2026, rating: 8.6, quality: "1080p FHD", isLive: true, url: "", desc: "حفلات ومقاطع موسيقية مختارة.", bg: "linear-gradient(145deg,#331c10,#0c0e13)", episodes: [] },
      { id: "live-247", title: "لقطة 24/7", type: "live", genre: "منوعات", year: 2026, rating: 8.8, quality: "4K", isLive: true, url: "", desc: "مختارات لقطة على مدار الساعة.", bg: "linear-gradient(145deg,#242116,#0b0d12)", episodes: [] }
    ];

    const cloneSeed = () => JSON.parse(JSON.stringify(SEED));
    const cloneChannels = (list) => JSON.parse(JSON.stringify(list));

    function readStore(key, fallback) {
      try { const raw = window.localStorage.getItem(PREFIX + key); return raw ? JSON.parse(raw) : fallback; }
      catch (_) { storageOk = false; return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback; }
    }
    function writeStore(key, val) {
      try { window.localStorage.setItem(PREFIX + key, JSON.stringify(val)); }
      catch (_) { storageOk = false; mem[key] = val; }
    }

    const $ = (id) => document.getElementById(id);
    const savedMedia = readStore("media", null);
    const initialMedia = Array.isArray(savedMedia) && savedMedia.length
      ? savedMedia.filter((m) => !String(m.id || "").startsWith("bein-"))
      : cloneSeed();

    const state = {
      media: initialMedia.length ? initialMedia : cloneSeed(),
      favs: readStore("favs", ["mobland"]) || ["mobland"],
      progress: readStore("progress", {}) || {},
      theme: readStore("theme", "dark") || "dark",
      typeFilter: "all", dockMode: "home", query: "", sort: "default",
      heroIdx: 0, activeItem: null, playing: false, simTime: 0, simDuration: 180,
      liveSecs: 1, rafId: null, lastTick: 0, blobUrl: ""
    };

    let toastTimer = null;
    function toast(msg) {
      const el = $("toast"); if (!el) return;
      el.textContent = msg; el.classList.add("show");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
    }

    function bindTap(el, fn) {
      if (!el) return;
      let last = 0;
      const run = (e) => { const now = Date.now(); if (now - last < 240) return; last = now; fn(e); };
      el.onclick = run;
      el.onpointerup = (e) => { if (e && e.pointerType !== "mouse") run(e); };
    }

    const labelType = (t) => t === "live" ? "مباشر" : t === "sports" ? "رياضة" : t === "series" ? "مسلسل" : "فيلم";
    const isFav = (id) => state.favs.includes(id);
    const findItem = (id) => state.media.find((m) => m.id === id) || state.media[0] || null;
    const fmt = (sec) => { const s = Math.max(0, Math.floor(sec || 0)); return \`\${String(Math.floor(s / 60)).padStart(2, "0")}:\${String(s % 60).padStart(2, "0")}\`; };
    const syncDock = () => document.querySelectorAll("#dock button").forEach((b) => b.classList.toggle("active", b.dataset.dock === state.dockMode));

    function mergeChannels(items) {
      const source = Array.isArray(items) && items.length ? cloneChannels(items) : [];
      const existing = new Set(state.media.map((m) => m.id));
      const added = source.filter((ch) => !existing.has(ch.id) && !String(ch.id || "").startsWith("bein-"));
      state.media = [...added, ...state.media];
      writeStore("media", state.media);
      renderAll();
      toast(added.length ? \`تمت إضافة \${added.length} قنوات\` : "القنوات مضافة مسبقاً");
      return added.map((m) => m.id);
    }

    function removeBeinChannels() {
      const before = state.media.length;
      state.media = state.media.filter((m) => !String(m.id || "").startsWith("bein-"));
      if (!state.media.length) state.media = cloneSeed();
      writeStore("media", state.media);
      renderAll();
      const removed = before - state.media.length;
      toast(removed ? \`تم حذف \${removed} قنوات beIN\` : "لا توجد قنوات beIN");
      return removed;
    }

    function attachStream(video, url) {
      if (!video) return;
      if (window.hlsInstance) { window.hlsInstance.destroy(); window.hlsInstance = null; }
      if (!url) { video.pause(); video.removeAttribute("src"); video.classList.add("hidden"); return; }
      video.classList.remove("hidden");
      if (/\\.m3u8(\\?|$)/i.test(url) && !video.canPlayType("application/vnd.apple.mpegurl")) {
        if (window.Hls && window.Hls.isSupported()) {
          const hls = new window.Hls({ enableWorker: true });
          hls.loadSource(url); hls.attachMedia(video); window.hlsInstance = hls;
          video.play().catch(() => {}); return;
        }
      }
      video.src = url;
      video.play().catch(() => video.classList.add("hidden"));
    }

    function toggleFav(id) {
      state.favs = isFav(id) ? state.favs.filter((x) => x !== id) : [...state.favs, id];
      writeStore("favs", state.favs); renderAll();
      toast(isFav(id) ? "تمت الإضافة إلى قائمتي" : "تمت الإزالة من قائمتي");
    }

    function applyTheme() {
      const light = state.theme === "light";
      document.body.classList.toggle("light", light);
      $("themeBtn").textContent = light ? "داكن" : "فاتح";
    }

    function openModal(id) { const el = $(id); if (el) el.classList.add("open"); }
    function closeModal(id) {
      if (id === "playerModal") { stopLoop(); attachStream($("videoEl"), ""); }
      const el = $(id); if (el) el.classList.remove("open");
    }

    function renderHero() {
      const list = state.media.slice(0, 4);
      const item = list[list.length ? (state.heroIdx % list.length) : 0] || state.media[0];
      if (!item) return;
      $("heroQuality").textContent = item.quality || "4K";
      $("heroLive").style.display = item.isLive ? "inline-flex" : "none";
      $("heroMeta").textContent = \`\${labelType(item.type)} • ★ \${item.rating} • \${item.year}\`;
      $("heroTitle").textContent = item.title;
      $("heroDesc").textContent = item.desc || "";
      const dots = $("heroDots"); dots.innerHTML = "";
      list.forEach((_, idx) => {
        const b = document.createElement("button"); b.type = "button";
        b.className = "dot" + (idx === (state.heroIdx % list.length) ? " active" : "");
        bindTap(b, () => { state.heroIdx = idx; renderHero(); }); dots.appendChild(b);
      });
    }

    function renderTop10() {
      const rail = $("top10Rail"); rail.innerHTML = "";
      state.media.slice(0, 10).forEach((item, i) => {
        const card = document.createElement("button"); card.type = "button"; card.className = "rank-card";
        card.style.background = item.bg || "linear-gradient(145deg,#252218,#0c0e13)";
        card.innerHTML = \`<div class="card-top"><span class="badge \${item.isLive ? "badge-live" : "badge-gold"}">\${item.isLive ? "LIVE" : (item.quality || "4K")}</span><span class="badge badge-soft">★ \${item.rating}</span></div><div><div class="card-title">\${item.title}</div><div class="card-sub">\${labelType(item.type)}</div></div><div class="rank-num">\${i + 1}</div>\`;
        bindTap(card, () => openDetails(item.id)); rail.appendChild(card);
      });
    }

    function renderCatalog() {
      let list = state.media.slice();
      if (state.typeFilter === "favs") list = list.filter((m) => isFav(m.id));
      else if (state.typeFilter !== "all") list = list.filter((m) => m.type === state.typeFilter);
      if (state.query.trim()) {
        const q = state.query.trim().toLowerCase();
        list = list.filter((m) => (m.title || "").toLowerCase().includes(q) || (m.genre || "").toLowerCase().includes(q));
      }
      if (state.sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      if (state.sort === "year") list.sort((a, b) => (b.year || 0) - (a.year || 0));

      $("catalogTitle").textContent = state.typeFilter === "all" ? "المكتبة والبث" : \`قسم \${labelType(state.typeFilter)}\`;
      $("catalogCount").textContent = \`\${list.length} أعمال\`;

      const grid = $("catalogGrid"); grid.innerHTML = "";
      list.forEach((item) => {
        const card = document.createElement("div"); card.className = "card";
        card.style.background = item.bg || "linear-gradient(145deg,#24211a,#0b0d12)";
        const top = document.createElement("div"); top.className = "card-top";
        top.innerHTML = \`<span class="badge \${item.isLive ? "badge-live" : "badge-soft"}">\${item.isLive ? "LIVE" : (item.quality || "HD")}</span>\`;
        const favBtn = document.createElement("button"); favBtn.type = "button"; favBtn.className = "badge badge-soft";
        favBtn.textContent = isFav(item.id) ? "♥" : "♡";
        bindTap(favBtn, (e) => { if (e && e.stopPropagation) e.stopPropagation(); toggleFav(item.id); });
        top.appendChild(favBtn);
        const bottom = document.createElement("div");
        bottom.innerHTML = \`<div class="card-title">\${item.title}</div><div class="card-sub">\${labelType(item.type)} • ★ \${item.rating}</div>\`;
        card.appendChild(top); card.appendChild(bottom);
        bindTap(card, () => openDetails(item.id)); grid.appendChild(card);
      });
    }

    function renderAdmin() {
      const box = $("adminList"); box.innerHTML = "";
      state.media.forEach((item) => {
        const row = document.createElement("div"); row.className = "admin-item";
        const meta = document.createElement("div"); meta.className = "admin-meta";
        meta.textContent = \`\${item.title} (\${item.id} • \${labelType(item.type)})\`;

        const urlInput = document.createElement("input"); urlInput.className = "input admin-url";
        urlInput.placeholder = "رابط MP4 أو m3u8"; urlInput.value = item.url || "";

        const actions = document.createElement("div"); actions.className = "admin-actions";
        const saveBtn = document.createElement("button"); saveBtn.type = "button"; saveBtn.className = "pill"; saveBtn.textContent = "حفظ الرابط";
        bindTap(saveBtn, () => {
          item.url = urlInput.value.trim();
          writeStore("media", state.media); renderAll(); toast("تم حفظ الرابط");
        });

        const del = document.createElement("button"); del.type = "button"; del.className = "pill"; del.textContent = "حذف";
        bindTap(del, () => {
          const next = state.media.filter((m) => m.id !== item.id);
          state.media = next.length ? next : cloneSeed();
          writeStore("media", state.media); renderAll(); toast("تم الحذف");
        });

        actions.appendChild(saveBtn); actions.appendChild(del);
        row.appendChild(meta); row.appendChild(urlInput); row.appendChild(actions);
        box.appendChild(row);
      });
    }

    function renderAll() { renderHero(); renderTop10(); renderCatalog(); renderAdmin(); syncDock(); }

    function openDetails(id) {
      const item = findItem(id); if (!item) return;
      $("dTitle").textContent = item.title;
      $("dMeta").textContent = \`\${labelType(item.type)} • ★ \${item.rating} • \${item.quality}\`;
      $("dDesc").textContent = item.desc || "";
      bindTap($("dPlay"), () => { closeModal("detailsModal"); openPlayer(item, item.url || ""); });
      $("dFav").textContent = isFav(item.id) ? "✓ في قائمتي" : "+ قائمتي";
      bindTap($("dFav"), () => { toggleFav(item.id); openDetails(item.id); });
      const box = $("dEpisodes"); box.innerHTML = "";
      if (item.episodes && item.episodes.length) {
        const grid = document.createElement("div"); grid.className = "episodes";
        item.episodes.forEach((ep) => {
          const btn = document.createElement("button"); btn.type = "button"; btn.className = "ep-btn"; btn.textContent = ep.title;
          bindTap(btn, () => { closeModal("detailsModal"); openPlayer({ ...item, title: \`\${item.title} — \${ep.title}\` }, ep.url || item.url || ""); });
          grid.appendChild(btn);
        });
        box.appendChild(grid);
      }
      openModal("detailsModal");
    }

    function stopLoop() { if (state.rafId) cancelAnimationFrame(state.rafId); state.rafId = null; }

    function drawFrame(now) {
      const canvas = $("stageCanvas"), item = state.activeItem;
      if (!canvas || !item) return;
      const ctx = canvas.getContext("2d");
      if (state.playing) {
        const dt = state.lastTick ? Math.min(1, (now - state.lastTick) / 1000) : 0.016;
        if (item.isLive) state.liveSecs += dt;
        else { state.simTime = Math.min(state.simDuration, state.simTime + dt); state.progress[item.id] = { time: state.simTime, duration: state.simDuration }; writeStore("progress", state.progress); }
      }
      state.lastTick = now;
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, item.isLive ? "#2d0b10" : "#221b0c"); grad.addColorStop(1, "#08090d");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.textAlign = "center"; ctx.fillStyle = "#f5f7fb"; ctx.font = "900 42px system-ui, sans-serif";
      ctx.fillText(item.title, canvas.width / 2, canvas.height * 0.44);
      ctx.fillStyle = "#f5b700"; ctx.font = "700 22px system-ui, sans-serif";
      ctx.fillText(item.isLive ? \`LIVE • ON AIR \${fmt(state.liveSecs)}\` : \`\${$("qualitySelect").value} • \${fmt(state.simTime)} / \${fmt(state.simDuration)}\`, canvas.width / 2, canvas.height * 0.58);
      const sub = $("subSelect").value;
      $("captionEl").style.display = sub === "off" ? "none" : "block";
      $("captionEl").textContent = sub === "en" ? "Stream Ready — Laqta OTT" : "ترجمة عربية مفعّلة — منصة لقطة (منتظر الاسدي)";
      if (item.isLive) { $("seekRow").style.display = "none"; $("pctBadge").textContent = "LIVE"; }
      else {
        $("seekRow").style.display = "grid"; $("seekRange").value = String(Math.floor(state.simTime));
        $("timeCur").textContent = fmt(state.simTime); $("timeDur").textContent = fmt(state.simDuration);
        $("pctBadge").textContent = \`\${Math.round((state.simTime / state.simDuration) * 100)}%\`;
      }
      $("togglePlayBtn").textContent = state.playing ? "⏸ إيقاف" : "▶ تشغيل";
      state.rafId = requestAnimationFrame(drawFrame);
    }

    function openPlayer(item, url) {
      state.activeItem = item;
      const saved = state.progress[item.id];
      state.simTime = saved && !item.isLive ? Math.min(state.simDuration - 1, saved.time || 0) : 0;
      state.playing = true; state.lastTick = performance.now();
      const qSel = $("qualitySelect");
      qSel.value = Array.from(qSel.options).some((o) => o.value === item.quality) ? item.quality : "1080p FHD";
      $("pTitle").textContent = item.title;
      $("pMeta").textContent = \`\${labelType(item.type)} • \${qSel.value} • منتظر الاسدي\`;
      attachStream($("videoEl"), url || "");
      openModal("playerModal"); stopLoop(); state.rafId = requestAnimationFrame(drawFrame);
    }

    function restoreLibrary() {
      state.media = cloneSeed(); state.typeFilter = "all"; state.dockMode = "home"; state.query = ""; state.sort = "default";
      $("searchInput").value = ""; $("sortSelect").value = "default";
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.type === "all"));
      writeStore("media", state.media); renderAll(); toast("تمت استعادة المكتبة الافتراضية");
    }

    bindTap($("themeBtn"), () => { state.theme = state.theme === "dark" ? "light" : "dark"; writeStore("theme", state.theme); applyTheme(); toast(state.theme === "light" ? "الوضع الفاتح" : "الوضع الداكن"); });
    bindTap($("adminBtn"), () => { $("pinInput").value = ""; openModal("pinModal"); });
    bindTap($("closeDetailsBtn"), () => closeModal("detailsModal"));
    bindTap($("closePlayerBtn"), () => closeModal("playerModal"));
    bindTap($("closePinBtn"), () => closeModal("pinModal"));
    bindTap($("restoreBtn"), restoreLibrary);
    bindTap($("seedAdminBtn"), restoreLibrary);
    bindTap($("importChannelsBtn"), () => mergeChannels([...EXTRA_CHANNELS, ...MORE_CHANNELS]));
    bindTap($("cleanBeinBtn"), removeBeinChannels);
    bindTap($("closeAdminBtn"), () => $("adminPanel").classList.remove("open"));

    ["detailsModal", "playerModal", "pinModal"].forEach((id) => { const m = $(id); if (m) m.onclick = (e) => { if (e.target === m) closeModal(id); }; });

    document.querySelectorAll(".cat-btn").forEach((btn) => {
      bindTap(btn, () => {
        state.typeFilter = btn.dataset.type || "all";
        state.dockMode = state.typeFilter === "all" ? "home" : "browse";
        document.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog(); syncDock();
      });
    });

    document.querySelectorAll("#dock button").forEach((btn) => {
      bindTap(btn, () => {
        const mode = btn.dataset.dock; state.dockMode = mode; syncDock();
        if (mode === "home") { restoreLibrary(); window.scrollTo({ top: 0, behavior: "smooth" }); }
        if (mode === "search") { $("catalogSection").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("searchInput").focus(), 180); }
        if (mode === "more") { $("pinInput").value = ""; openModal("pinModal"); }
      });
    });

    bindTap($("heroPlay"), () => { const item = state.media[state.heroIdx % state.media.length] || state.media[0]; if (item) openPlayer(item, item.url || ""); });
    bindTap($("heroDetails"), () => { const item = state.media[state.heroIdx % state.media.length] || state.media[0]; if (item) openDetails(item.id); });
    $("searchInput").addEventListener("input", (e) => { state.query = e.target.value; renderCatalog(); });
    $("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderCatalog(); });

    $("pinForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("pinInput").value.trim() === PIN) {
        closeModal("pinModal"); $("adminPanel").classList.add("open"); $("adminPanel").scrollIntoView({ behavior: "smooth" }); toast("تم فتح لوحة الإدارة");
      } else toast("الرمز غير صحيح");
    });

    $("addForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("fTitle").value.trim(); if (!title) return;
      const type = $("fType").value, season = Math.max(1, Number($("fSeason").value) || 1);
      const epCount = type === "series" ? Math.max(1, Number($("fEpisodes").value) || 1) : 0;
      const url = $("fUrl").value.trim();
      const episodes = Array.from({ length: epCount }, (_, i) => ({ season, num: i + 1, title: \`م\${season} • الحلقة \${i + 1}\`, url }));
      state.media.unshift({
        id: \`item-\${Date.now()}\`, title, type, genre: labelType(type), year: 2026,
        rating: Number($("fRating").value) || 8.0, quality: type === "live" || type === "sports" ? "4K" : "1080p FHD",
        isLive: type === "live" || type === "sports", url, desc: $("fDesc").value.trim() || "محتوى مضاف عبر لوحة إدارة لقطة.",
        bg: type === "sports" ? "linear-gradient(145deg,#3b2606,#0c0e14)" : "linear-gradient(145deg,#272219,#0c0e13)", episodes
      });
      writeStore("media", state.media); e.target.reset(); renderAll(); toast("تمت الإضافة بنجاح");
    });

    $("seekRange").addEventListener("input", (e) => {
      state.simTime = Number(e.target.value) || 0;
      if (state.activeItem) { state.progress[state.activeItem.id] = { time: state.simTime, duration: state.simDuration }; writeStore("progress", state.progress); }
    });

    bindTap($("togglePlayBtn"), () => {
      state.playing = !state.playing; state.lastTick = performance.now();
      const v = $("videoEl");
      if (!v.classList.contains("hidden")) { if (state.playing) v.play().catch(() => {}); else v.pause(); }
    });

    bindTap($("localFileBtn"), () => $("localFileInput").click());
    $("localFileInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0]; if (!file) return;
      if (state.blobUrl) URL.revokeObjectURL(state.blobUrl);
      state.blobUrl = URL.createObjectURL(file); attachStream($("videoEl"), state.blobUrl); toast("تم تحميل ملف MP4 المحلي");
    });

    window.LaqtaCommands = {
      version: "v19", prefix: PREFIX, pin: PIN,
      diag: () => ({ version: "v19", protocol: location.protocol, storageOk, mediaCount: state.media.length, theme: state.theme, filter: state.typeFilter }),
      theme: (mode) => { state.theme = mode === "light" || mode === "dark" ? mode : (state.theme === "dark" ? "light" : "dark"); writeStore("theme", state.theme); applyTheme(); return state.theme; },
      filter: (type) => { state.typeFilter = type || "all"; state.dockMode = state.typeFilter === "all" ? "home" : "browse"; document.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.type === state.typeFilter)); renderCatalog(); syncDock(); return state.typeFilter; },
      search: (q) => { state.query = String(q || ""); $("searchInput").value = state.query; renderCatalog(); return state.query; },
      openAdmin: (pin) => { if (String(pin || PIN) === PIN) { closeModal("pinModal"); $("adminPanel").classList.add("open"); return true; } return false; },
      addChannels: (items) => mergeChannels(Array.isArray(items) && items.length ? items : EXTRA_CHANNELS),
      addMoreChannels: (items) => mergeChannels(Array.isArray(items) && items.length ? items : MORE_CHANNELS),
      addAllChannels: () => mergeChannels([...EXTRA_CHANNELS, ...MORE_CHANNELS]),
      removeBeinChannels,
      setStream: (id, url) => { const item = state.media.find((m) => m.id === id); if (!item) return false; item.url = String(url || "").trim(); writeStore("media", state.media); renderAll(); toast("تم تحديث رابط البث"); return { id: item.id, url: item.url }; },
      setSportsStream: (url) => window.LaqtaCommands.setStream("sports-cup", url),
      clearStream: (id) => window.LaqtaCommands.setStream(id, ""),
      listStreams: () => state.media.map((m) => ({ id: m.id, title: m.title, url: m.url || "" })),
      restore: () => { restoreLibrary(); return state.media.length; },
      resetStorage: () => { try { Object.keys(window.localStorage).filter((k) => k.startsWith(PREFIX)).forEach((k) => window.localStorage.removeItem(k)); } catch (_) {} restoreLibrary(); return true; },
      play: (id, overrideUrl) => { const item = findItem(id); if (!item) return false; const targetUrl = typeof overrideUrl === "string" ? overrideUrl.trim() : (item.url || ""); openPlayer(item, targetUrl); return item.id; }
    };

    applyTheme();
    renderAll();
  })();
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response("ok", { status: 200, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    return new Response(HTML, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  }
};
