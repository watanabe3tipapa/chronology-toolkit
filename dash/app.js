const CATEGORIES = [
  { id: "cat0", label: "地震情報" },
  { id: "cat1", label: "津波情報" },
  { id: "cat2", label: "避難指示" },
  { id: "cat3", label: "被害状況" },
  { id: "cat4", label: "消防・救助" },
  { id: "cat5", label: "ライフライン" },
  { id: "cat6", label: "交通" },
  { id: "cat7", label: "医療・救護" },
  { id: "cat8", label: "政府・自治体対応" },
  { id: "cat9", label: "その他" },
];

let disasterIndex = [];
let currentDisasterId = null;

function esc(s) {
  if (typeof s !== "string") return "";
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

function escAttr(s) {
  return esc(String(s)).replace(/"/g, "&quot;");
}

function normalizeEntry(e) {
  if (!e || typeof e !== "object") return null;
  let catIndex = parseInt(e.categoryIndex, 10);
  if (isNaN(catIndex) || catIndex < 0 || catIndex > 9) catIndex = 9;
  return {
    datetime: typeof e.datetime === "string" ? e.datetime : "",
    categoryIndex: catIndex,
    title: typeof e.title === "string" ? e.title : "",
    source: typeof e.source === "string" ? e.source : "",
    url: typeof e.url === "string" ? e.url : "",
    status: e.status === "公式" ? "公式" : "未確認",
    note: typeof e.note === "string" ? e.note : "",
  };
}

function httpUrl(u) {
  return /^https?:\/\//i.test(u) ? u : "";
}

function renderLoadError(main, message) {
  main.innerHTML = `<div class="card empty-state"><p>${esc(message)}</p><p>ローカルでファイルを開いた場合は HTTP サーバ経由で開いてください（例: python3 -m http.server）。</p></div>`;
}

async function loadDisaster(main, id) {
  const meta = disasterIndex.find(d => d.id === id);
  if (!meta) return;
  currentDisasterId = id;
  let data;
  try {
    const res = await fetch("data/" + encodeURIComponent(meta.file));
    if (!res.ok) throw new Error("HTTP " + res.status);
    data = await res.json();
  } catch (e) {
    renderLoadError(main, "災害データの読み込みに失敗しました");
    return;
  }
  renderDashboard(main, data);
}

function renderDashboard(main, data) {
  const entries = (Array.isArray(data.entries) ? data.entries : []).map(normalizeEntry).filter(Boolean);
  const xLinks = (Array.isArray(data.xLinks) ? data.xLinks : []).filter(l => l && typeof l === "object" && httpUrl(l.url || ""));
  const youtubeLinks = (Array.isArray(data.youtubeLinks) ? data.youtubeLinks : []).filter(l => l && typeof l === "object" && typeof l.query === "string" && l.query.trim() !== "");
  const hashtags = (Array.isArray(data.hashtags) ? data.hashtags : []).filter(t => typeof t === "string" && t);
  const officialCount = entries.filter(e => e.status === "公式").length;

  let html = `<div class="card"><h2>災害ダッシュボード（試作）</h2>`;
  html += `<div class="disaster-select"><label for="disaster-select">災害を選択</label><select id="disaster-select" onchange="loadDisaster(document.getElementById('screen'), this.value)">`;
  disasterIndex.forEach(d => {
    html += `<option value="${escAttr(d.id)}" ${d.id === currentDisasterId ? "selected" : ""}>${esc(d.title)}</option>`;
  });
  html += `</select></div>`;
  html += `<p class="summary">${esc(data.summary || "")}</p>`;
  html += `<p class="meta">発生日: ${esc(data.occurredAt || "")} / 最終更新: ${esc(data.updatedAt || "")}</p>`;
  if (hashtags.length > 0) {
    html += `<div class="hashtags">${hashtags.map(t => `<span class="hashtag">${esc(t)}</span>`).join("")}</div>`;
  }
  html += `<div class="kpis mt-8">`;
  html += `<div class="kpi"><div class="kpi-num">${entries.length}</div><div class="kpi-label">情報件数</div></div>`;
  html += `<div class="kpi"><div class="kpi-num">${officialCount}</div><div class="kpi-label">公式情報</div></div>`;
  html += `<div class="kpi"><div class="kpi-num">${xLinks.length}</div><div class="kpi-label">Xリンク</div></div>`;
  html += `<div class="kpi"><div class="kpi-num">${youtubeLinks.length}</div><div class="kpi-label">YouTubeリンク</div></div>`;
  html += `</div></div>`;

  html += `<div class="card"><h2>カテゴリ別件数</h2><div class="tl-stats">`;
  CATEGORIES.forEach((c, i) => {
    const cnt = entries.filter(e => e.categoryIndex === i).length;
    if (cnt > 0) html += `<span class="stat-chip cat-${i}">${esc(c.label)} ${cnt}</span>`;
  });
  html += `</div><h3>時系列</h3><div class="timeline">`;
  const sorted = [...entries].sort((a, b) => a.datetime.localeCompare(b.datetime));
  let currentDate = null;
  sorted.forEach(e => {
    const datePart = e.datetime.slice(0, 10);
    if (datePart !== currentDate) {
      currentDate = datePart;
      html += `<div class="tl-date-group">${esc(datePart)}</div>`;
    }
    const dt = e.datetime.replace("T", " ");
    const cat = CATEGORIES[e.categoryIndex];
    const statusClass = e.status === "公式" ? "status-official" : "status-unverified";
    html += `<div class="tl-item"><div class="tl-time">${esc(dt)} <span class="tl-cat cat-${e.categoryIndex}">${esc(cat.label)}</span><span class="status-badge ${statusClass}">${esc(e.status)}</span></div>`;
    html += `<div class="tl-title">${esc(e.title)}</div>`;
    if (e.source || e.url) {
      html += `<div class="tl-source">出典: ${esc(e.source)}`;
      const u = httpUrl(e.url);
      if (u) html += ` <a href="${escAttr(u)}" target="_blank" rel="noopener noreferrer">原文を開く</a>`;
      html += `</div>`;
    }
    if (e.note) html += `<div class="tl-source">${esc(e.note)}</div>`;
    html += `</div>`;
  });
  html += `</div></div>`;

  html += `<div class="card"><h2>X リンク集</h2><p class="meta mb-16">投稿本文は転載せず、X の原文（検索結果・投稿）へのリンクのみを表示します。</p><div class="x-links">`;
  if (xLinks.length === 0) {
    html += `<p class="meta">X リンクはまだ登録されていません。</p>`;
  }
  xLinks.forEach(l => {
    html += `<div class="x-link"><div><div class="x-label">${esc(l.label || "")}</div><div class="x-note">${esc(l.note || "")}</div></div><a class="x-open" href="${escAttr(httpUrl(l.url))}" target="_blank" rel="noopener noreferrer">Xで開く</a></div>`;
  });
  html += `</div></div>`;

  html += `<div class="card"><h2>YouTube リンク集</h2><p class="meta mb-16">動画は埋め込みも転載もせず、YouTube の検索結果へのリンクのみを表示します。</p><div class="x-links">`;
  if (youtubeLinks.length === 0) {
    html += `<p class="meta">YouTube リンクはまだ登録されていません。</p>`;
  }
  youtubeLinks.forEach(l => {
    const url = "https://www.youtube.com/results?search_query=" + encodeURIComponent(l.query);
    html += `<div class="x-link"><div><div class="x-label">${esc(l.label || l.query)}</div><div class="x-note">${esc(l.note || "")}</div></div><a class="x-open yt-open" href="${escAttr(url)}" target="_blank" rel="noopener noreferrer">YouTubeで開く</a></div>`;
  });
  html += `</div></div>`;

  main.innerHTML = html;
}

async function init() {
  const main = document.getElementById("screen");
  let index;
  try {
    const res = await fetch("data/index.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    index = await res.json();
  } catch (e) {
    renderLoadError(main, "災害一覧の読み込みに失敗しました");
    return;
  }
  disasterIndex = (Array.isArray(index.disasters) ? index.disasters : []).filter(d => d && typeof d === "object" && d.id && d.file);
  if (disasterIndex.length === 0) {
    renderLoadError(main, "表示できる災害データがありません");
    return;
  }
  loadDisaster(main, disasterIndex[0].id);
}

document.addEventListener("DOMContentLoaded", init);
