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
        if (typeof parsed.name !== "string" || !parsed.name) parsed.name = "我が家のタイムライン";
        // ensure all phase entries exist
        PHASES.forEach(p => {
          if (!parsed.phases.find(x => x.phaseId === p.id)) {
            parsed.phases.push({ phaseId: p.id, actions: [] });
          }
        });
        // ensure all item categories exist
        ITEM_CATEGORIES.forEach(c => {
          if (!parsed.items.find(x => x.category === c)) {
            parsed.items.push({ category: c, entries: [] });
          }
        });
        return parsed;
      }
    }
  } catch (e) { /* ignore */ }
  return defaultData();
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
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
  `;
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
  data.family.splice(index, 1);
  saveData();
  renderFamily(document.getElementById("screen"));
}

/* === Phases === */
function renderPhases(main) {
  let html = `<div class="card"><h2>フェーズごとの行動</h2><p class="mb-16">各フェーズで「誰が」「何をする」を入力してください。</p>`;
  PHASES.forEach((p, pi) => {
    const phaseData = data.phases.find(x => x.phaseId === p.id) || { actions: [] };
    html += `<div class="phase-block">`;
    html += `<div class="phase-header">${esc(p.label)}</div>`;
    phaseData.actions.forEach((a, ai) => {
      const assigneeName = data.family.find(m => m.id === a.assigneeId);
      html += `<div class="action-row">
        <span class="action-text">${esc(a.text)}</span>
        <span class="action-assignee">${assigneeName ? esc(assigneeName.name) : "—"}</span>
        <button class="btn btn-danger btn-sm" onclick="removeAction(${pi}, ${ai})">削除</button>
      </div>`;
    });
    html += `<div class="add-action-area">
      <input type="text" id="action-text-${pi}" placeholder="防災行動" />
      <select id="action-assignee-${pi}">
        <option value="">担当者を選択</option>
        ${data.family.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}
      </select>
      <button class="btn btn-primary btn-sm" onclick="addAction(${pi})">追加</button>
    </div>`;
    html += `</div>`;
  });
  html += `</div>`;
  main.innerHTML = html;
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
  let html = `<div class="card"><h2>持ち出し品チェックリスト</h2><p class="mb-16">避難時に持ち出すものをカテゴリごとに登録します。</p>`;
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
  html += `<div class="card"><h2>${esc(data.name)}</h2><p>家族: ${data.family.map(m => m.name).join("、")}</p>`;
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