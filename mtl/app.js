const PHASES = [
  { id: "p01", label: "普段（発災前）" },
  { id: "p02", label: "緊急地震速報〜発災" },
  { id: "p03", label: "発災〜2分（揺れ）" },
  { id: "p04", label: "2分〜10分" },
  { id: "p05", label: "10分〜30分" },
  { id: "p06", label: "30分〜1時間" },
  { id: "p07", label: "1時間〜3時間" },
  { id: "p08", label: "3時間〜6時間" },
  { id: "p09", label: "6時間〜12時間" },
  { id: "p10", label: "12時間〜24時間" },
  { id: "p11", label: "24時間〜72時間" },
  { id: "p12", label: "72時間〜1週間" },
  { id: "p13", label: "1週間〜" },
];

const ITEM_CATEGORIES = ["水・食料", "衣類", "貴重品", "医療・衛生", "情報・通信", "工具", "その他"];

const PHASE_GUIDES = {
  p01: "日常の準備。非常持出品の確認、家族との連絡方法・避難場所の打ち合わせ。",
  p02: "緊急地震速報を受信。姿勢を低くして頭を守る。揺れに備える。",
  p03: "揺れが収まるまで頭を守る。慌てて外に飛び出さない。",
  p04: "火の始末、玄関を開けて脱出口を確保。靴を履く。",
  p05: "家族の安否確認。周囲の状況を見て避難が必要か判断する。",
  p06: "避難場所・避難経路の確認。持ち出し品をまとめる。",
  p07: "必要なら避難を開始。防災ラジオで情報収集。",
  p08: "避難所へ移動。家族の所在を確認し合う。",
  p09: "避難所で生活開始。水・食料の確保。",
  p10: "余震に警戒。最新情報の収集を継続。",
  p11: "長期的な避難生活の準備。生活物資の補充。",
  p12: "避難生活の継続。心身の健康管理を心がける。",
  p13: "復旧に向けた準備。生活再建の計画を立てる。",
};

const PRESET_ACTIONS = {
  p01: ["非常持出品の確認", "家族との連絡方法の確認", "家具の転倒防止", "避難場所の確認"],
  p02: ["姿勢を低くし頭を守る", "テーブルの下に隠れる"],
  p03: ["頭を守る", "火元から離れる"],
  p04: ["火の始末", "玄関を開けて出口を確保", "靴を履く"],
  p05: ["家族の安否確認", "避難するか判断"],
  p06: ["避難経路の確認", "持ち出し品を準備"],
  p07: ["避難の準備", "防災ラジオで情報収集"],
  p08: ["避難所へ移動", "家族の所在確認"],
  p09: ["避難所での生活開始", "水・食料の確保"],
  p10: ["余震への警戒", "情報収集の継続"],
  p11: ["生活物資の補充", "長期的な避難生活の準備"],
  p12: ["心身の健康管理", "避難生活の継続"],
  p13: ["復旧計画の立案", "生活再建の準備"],
};

const PRESET_ITEMS = {
  "水・食料": ["飲料水（1人1日3L×3日分）", "非常食（3日分）", "携帯トイレ"],
  "衣類": ["防寒着", "運動靴"],
  "貴重品": ["現金（小銭含む）", "印鑑", "身分証明書のコピー"],
  "医療・衛生": ["救急セット", "常備薬", "ウェットティッシュ", "マスク"],
  "情報・通信": ["携帯ラジオ", "モバイルバッテリー", "予備電池"],
  "工具": ["懐中電灯", "軍手・手袋", "ヘルメット"],
  "その他": ["歯ブラシ", "生理用品"],
};

const STORAGE_KEY = "mtl_data";

function defaultData() {
  return {
    name: "我が家のタイムライン",
    family: [],
    phases: PHASES.map(p => ({ phaseId: p.id, actions: [] })),
    items: ITEM_CATEGORIES.map(c => ({ category: c, entries: [] })),
  };
}

let data = loadData();
let currentScreen = "top";

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && Array.isArray(parsed.family) && Array.isArray(parsed.phases) && Array.isArray(parsed.items)) {
        return normalizeData(parsed);
      }
    }
  } catch (e) { /* ignore */ }
  return defaultData();
}

function normalizeData(d) {
  d.family = d.family.filter(m => m && typeof m === "object").map((m, i) => ({
    id: m.id ? String(m.id) : "m-" + i + "-" + Date.now(),
    name: typeof m.name === "string" ? m.name : "",
  }));
  d.phases = d.phases.filter(p => p && typeof p === "object").map(p => ({
    phaseId: String(p.phaseId || ""),
    actions: (Array.isArray(p.actions) ? p.actions : []).filter(a => a && typeof a === "object").map(a => ({
      text: typeof a.text === "string" ? a.text : "",
      assigneeId: a.assigneeId ? String(a.assigneeId) : "",
    })),
  }));
  d.items = d.items.filter(c => c && typeof c === "object").map(c => ({
    category: String(c.category || ""),
    entries: (Array.isArray(c.entries) ? c.entries : []).filter(e => e && typeof e === "object").map(e => ({
      name: typeof e.name === "string" ? e.name : "",
      checked: !!e.checked,
    })),
  }));
  if (typeof d.name !== "string" || !d.name) d.name = "我が家のタイムライン";
  PHASES.forEach(p => {
    if (!d.phases.find(x => x.phaseId === p.id)) d.phases.push({ phaseId: p.id, actions: [] });
  });
  ITEM_CATEGORIES.forEach(c => {
    if (!d.items.find(x => x.category === c)) d.items.push({ category: c, entries: [] });
  });
  return d;
}

function saveData() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
}

/* === Navigation === */
function navigate(screen) {
  currentScreen = screen;
  document.querySelectorAll("nav button").forEach(b => {
    b.classList.toggle("active", b.dataset.screen === screen);
  });
  render();
}

/* === Render === */
function render() {
  const main = document.getElementById("screen");
  switch (currentScreen) {
    case "top": renderTop(main); break;
    case "family": renderFamily(main); break;
    case "phases": renderPhases(main); break;
    case "items": renderItems(main); break;
    case "preview": renderPreview(main); break;
  }
}

/* === Top === */
function renderTop(main) {
  main.innerHTML = `
    <div class="card">
      <h2>地震マイ・タイムライン</h2>
      <p>大地震に備え、家族の防災行動を時系列に整理しましょう。</p>
      <div class="top-actions">
        <button class="btn btn-primary" onclick="navigate('family')">1. 家族を登録</button>
        <button class="btn btn-primary" onclick="navigate('phases')">2. 行動を入力</button>
        <button class="btn btn-primary" onclick="navigate('items')">3. 持ち出し品</button>
        <button class="btn btn-primary" onclick="navigate('preview')">4. 印刷プレビュー</button>
      </div>
    </div>
    <div class="card">
      <h2>現在の状況</h2>
      <p>家族: ${data.family.length}人 / フェーズ入力: ${data.phases.reduce((s, p) => s + p.actions.length, 0)}件 / 持ち出し品: ${data.items.reduce((s, c) => s + c.entries.length, 0)}品</p>
      <button class="btn btn-secondary mt-16" onclick="resetData()">リセット</button>
    </div>
    <div class="card">
      <h2>バックアップ</h2>
      <p>データはブラウザの localStorage に保存されています。別の端末で使うには、エクスポートした JSON ファイルをインポートしてください。</p>
      <button class="btn btn-secondary mt-8" onclick="exportJSON()">バックアップ（JSON）をダウンロード</button>
      <button class="btn btn-secondary mt-8" onclick="importJSON()">バックアップから復元</button>
    </div>
  `;
}

function exportJSON() {
  download(JSON.stringify(data, null, 2), "my-timeline-backup.json", "application/json");
}

function importJSON() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.onchange = () => {
    const f = input.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(reader.result);
        if (d && typeof d === "object" && Array.isArray(d.family) && Array.isArray(d.phases) && Array.isArray(d.items)) {
          data = normalizeData(d);
          saveData();
          render();
          alert("バックアップから復元しました");
        } else {
          alert("ファイルの形式が正しくありません");
        }
      } catch (e) {
        alert("ファイルを読み込めませんでした");
      }
    };
    reader.readAsText(f);
  };
  input.click();
}

function download(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function resetData() {
  if (confirm("すべてのデータを削除しますか？")) {
    data = defaultData();
    saveData();
    render();
  }
}

/* === Family === */
function renderFamily(main) {
  let html = `
    <div class="card">
      <h2>家族メンバー</h2>
      <div class="form-group">
        <label>名前</label>
        <input type="text" id="family-name" placeholder="例: 自分、配偶者、長男..." />
      </div>
      <button class="btn btn-primary" onclick="addFamily()">追加</button>
    </div>
    <div class="card">
      <h2>メンバー一覧</h2>
  `;
  if (data.family.length === 0) {
    html += `<div class="empty-state"><p>まだ登録されていません</p></div>`;
  } else {
    html += `<table><thead><tr><th>名前</th><th class="actions"></th></tr></thead><tbody>`;
    data.family.forEach((m, i) => {
      html += `<tr><td>${esc(m.name)}</td><td class="actions"><button class="btn btn-danger btn-sm" onclick="removeFamily(${i})">削除</button></td></tr>`;
    });
    html += `</tbody></table>`;
  }
  html += `</div>`;
  main.innerHTML = html;
}

function addFamily() {
  const input = document.getElementById("family-name");
  const name = input.value.trim();
  if (!name) return;
  data.family.push({ id: Date.now().toString(), name });
  input.value = "";
  saveData();
  renderFamily(document.getElementById("screen"));
}

function removeFamily(index) {
  const id = data.family[index].id;
  data.family.splice(index, 1);
  data.phases.forEach(p => {
    p.actions.forEach(a => {
      if (a.assigneeId === id) a.assigneeId = "";
    });
  });
  saveData();
  renderFamily(document.getElementById("screen"));
}

/* === Phases === */
function renderPhases(main) {
  let html = `<div class="card"><h2>フェーズごとの行動</h2><p class="mb-16">各フェーズで「誰が」「何をする」を入力してください。プリセットをクリックするとすぐに追加できます。</p>`;
  PHASES.forEach((p, pi) => {
    const phaseData = data.phases.find(x => x.phaseId === p.id) || { actions: [] };
    const guide = PHASE_GUIDES[p.id] || "";
    const presets = PRESET_ACTIONS[p.id] || [];
    html += `<div class="phase-block">`;
    html += `<div class="phase-header">${esc(p.label)}</div>`;
    if (guide) html += `<p class="phase-guide">${esc(guide)}</p>`;
    phaseData.actions.forEach((a, ai) => {
      const assigneeName = data.family.find(m => m.id === a.assigneeId);
      html += `<div class="action-row">
        <span class="action-text">${esc(a.text)}</span>
        <span class="action-assignee">${assigneeName ? esc(assigneeName.name) : "—"}</span>
        <button class="btn btn-danger btn-sm" onclick="removeAction(${pi}, ${ai})">削除</button>
      </div>`;
    });
    if (presets.length > 0) {
      html += `<div class="preset-bar">`;
      presets.forEach((t, ti) => {
        html += `<button class="preset-chip" onclick="addPresetAction(${pi}, ${ti})">＋ ${esc(t)}</button>`;
      });
      html += `</div>`;
    }
    html += `<div class="add-action-area">
      <input type="text" id="action-text-${pi}" placeholder="防災行動" />
      <select id="action-assignee-${pi}">
        <option value="">担当者を選択</option>
        ${data.family.map(m => `<option value="${escAttr(m.id)}">${esc(m.name)}</option>`).join("")}
      </select>
      <button class="btn btn-primary btn-sm" onclick="addAction(${pi})">追加</button>
    </div>`;
    html += `</div>`;
  });
  html += `</div>`;
  main.innerHTML = html;
}

function addPresetAction(phaseIndex, presetIndex) {
  const phaseId = PHASES[phaseIndex].id;
  const text = (PRESET_ACTIONS[phaseId] || [])[presetIndex];
  if (!text) return;
  const phaseData = data.phases.find(x => x.phaseId === phaseId);
  if (phaseData.actions.some(a => a.text === text)) return;
  phaseData.actions.push({ text, assigneeId: "" });
  saveData();
  renderPhases(document.getElementById("screen"));
}

function addAction(phaseIndex) {
  const textInput = document.getElementById(`action-text-${phaseIndex}`);
  const assigneeSelect = document.getElementById(`action-assignee-${phaseIndex}`);
  const text = textInput.value.trim();
  if (!text) return;
  const phaseId = PHASES[phaseIndex].id;
  const phaseData = data.phases.find(x => x.phaseId === phaseId);
  phaseData.actions.push({ text, assigneeId: assigneeSelect.value });
  textInput.value = "";
  saveData();
  renderPhases(document.getElementById("screen"));
}

function removeAction(phaseIndex, actionIndex) {
  const phaseId = PHASES[phaseIndex].id;
  const phaseData = data.phases.find(x => x.phaseId === phaseId);
  phaseData.actions.splice(actionIndex, 1);
  saveData();
  renderPhases(document.getElementById("screen"));
}

/* === Items === */
function renderItems(main) {
  let html = `<div class="card"><h2>持ち出し品チェックリスト</h2><p class="mb-16">避難時に持ち出すものをカテゴリごとに登録します。まずは標準セットから始めるのがおすすめです。</p><button class="btn btn-secondary mb-16" onclick="addPresetItems()">標準セットを追加</button>`;
  ITEM_CATEGORIES.forEach((cat, ci) => {
    const catData = data.items.find(x => x.category === cat) || { entries: [] };
    html += `<div class="phase-block">`;
    html += `<div class="phase-header">${esc(cat)}</div>`;
    catData.entries.forEach((e, ei) => {
      html += `<div class="item-row">
        <input type="checkbox" class="item-check" ${e.checked ? "checked" : ""} onchange="toggleItem(${ci}, ${ei})" />
        <span class="item-name">${esc(e.name)}</span>
        <button class="btn btn-danger btn-sm" onclick="removeItem(${ci}, ${ei})">削除</button>
      </div>`;
    });
    html += `<div class="add-action-area">
      <input type="text" id="item-name-${ci}" placeholder="品目" />
      <button class="btn btn-primary btn-sm" onclick="addItem(${ci})">追加</button>
    </div>`;
    html += `</div>`;
  });
  html += `</div>`;
  main.innerHTML = html;
}

function addItem(catIndex) {
  const input = document.getElementById(`item-name-${catIndex}`);
  const name = input.value.trim();
  if (!name) return;
  const cat = ITEM_CATEGORIES[catIndex];
  const catData = data.items.find(x => x.category === cat);
  catData.entries.push({ name, checked: false });
  input.value = "";
  saveData();
  renderItems(document.getElementById("screen"));
}

function addPresetItems() {
  ITEM_CATEGORIES.forEach(cat => {
    const catData = data.items.find(x => x.category === cat);
    (PRESET_ITEMS[cat] || []).forEach(name => {
      if (!catData.entries.some(e => e.name === name)) {
        catData.entries.push({ name, checked: false });
      }
    });
  });
  saveData();
  renderItems(document.getElementById("screen"));
}

function removeItem(catIndex, itemIndex) {
  const cat = ITEM_CATEGORIES[catIndex];
  const catData = data.items.find(x => x.category === cat);
  catData.entries.splice(itemIndex, 1);
  saveData();
  renderItems(document.getElementById("screen"));
}

function toggleItem(catIndex, itemIndex) {
  const cat = ITEM_CATEGORIES[catIndex];
  const catData = data.items.find(x => x.category === cat);
  catData.entries[itemIndex].checked = !catData.entries[itemIndex].checked;
  saveData();
}

/* === Preview === */
function renderPreview(main) {
  if (data.family.length === 0) {
    main.innerHTML = `<div class="card empty-state"><p>まず家族を登録してください</p><button class="btn btn-primary mt-16" onclick="navigate('family')">家族登録へ</button></div>`;
    return;
  }
  let hasAction = data.phases.some(p => p.actions.length > 0);
  if (!hasAction) {
    main.innerHTML = `<div class="card empty-state"><p>まず防災行動を入力してください</p><button class="btn btn-primary mt-16" onclick="navigate('phases')">フェーズ入力へ</button></div>`;
    return;
  }
  let html = `<div class="card no-print">
    <h2>印刷プレビュー</h2>
    <p>ブラウザの印刷機能（Ctrl+P / Cmd+P）で印刷してください。</p>
    <button class="btn btn-primary mt-8" onclick="window.print()">印刷を開く</button>
  </div>`;
  html += `<div class="card"><h2>${esc(data.name)}</h2><p>家族: ${data.family.map(m => esc(m.name)).join("、")}</p>`;
  PHASES.forEach(p => {
    const phaseData = data.phases.find(x => x.phaseId === p.id);
    if (!phaseData || phaseData.actions.length === 0) return;
    html += `<div class="preview-phase"><h3>${esc(p.label)}</h3><ul>`;
    phaseData.actions.forEach(a => {
      const assignee = data.family.find(m => m.id === a.assigneeId);
      html += `<li><span class="assignee-tag">${assignee ? esc(assignee.name) : "—"}</span> ${esc(a.text)}</li>`;
    });
    html += `</ul></div>`;
  });
  html += `</div>`;
  // items section
  const hasItems = data.items.some(c => c.entries.length > 0);
  if (hasItems) {
    html += `<div class="card"><h2>持ち出し品チェックリスト</h2>`;
    data.items.forEach(c => {
      if (c.entries.length === 0) return;
      html += `<div class="preview-phase"><h3>${esc(c.category)}</h3><ul>`;
      c.entries.forEach(e => {
        html += `<li>${e.checked ? "☑" : "☐"} ${esc(e.name)}</li>`;
      });
      html += `</ul></div>`;
    });
    html += `</div>`;
  }
  main.innerHTML = html;
}

function escAttr(s) {
  return esc(String(s)).replace(/"/g, "&quot;");
}

function esc(s) {
  if (typeof s !== "string") return "";
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

/* === Init === */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("nav button").forEach(b => {
    b.addEventListener("click", () => navigate(b.dataset.screen));
  });
  navigate("top");
});