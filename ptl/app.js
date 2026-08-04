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
const STORAGE_KEY = "ptl_data";
function defaultData() {
  const seedId = "seed-quakes-2024-2026";
  const now = new Date().toLocaleDateString("ja-JP");
  const seedEvents = [
    { id:"s01", datetime:"2024-01-01T16:06", catIndex:0, content:"【前震】石川県能登地方 M5.5 最大震度5強（珠洲市）本震の4分前に発生", source:"気象庁" },
    { id:"s02", datetime:"2024-01-01T16:10", catIndex:0, content:"【本震】石川県能登地方 M7.6 最大震度7 輪島市・志賀町で震度7 約40秒間継続 北海道〜九州で有感", source:"気象庁" },
    { id:"s03", datetime:"2024-01-01T16:12", catIndex:1, content:"津波警報発表（石川県能登・加賀、富山県、新潟県）", source:"気象庁" },
    { id:"s04", datetime:"2024-01-01T16:13", catIndex:1, content:"富山に津波第1波到達（引き波47.5cm）地震発生からわずか3分後", source:"気象庁" },
    { id:"s05", datetime:"2024-01-01T16:21", catIndex:1, content:"輪島港で津波観測 1.2m以上（押し波）", source:"気象庁" },
    { id:"s06", datetime:"2024-01-01T16:22", catIndex:1, content:"大津波警報に切替（石川県能登）山形・福井・兵庫北部にも津波警報拡大", source:"気象庁" },
    { id:"s07", datetime:"2024-01-01T16:24", catIndex:0, content:"震源情報確定 M7.6 深さ16km 志賀町で震度7 長周期地震動階級4", source:"気象庁" },
    { id:"s08", datetime:"2024-01-01T17:00", catIndex:8, content:"官邸対策室設置 総理指示「情報提供・被害把握・救命救助に全力」", source:"首相官邸" },
    { id:"s09", datetime:"2024-01-01T17:30", catIndex:8, content:"特定災害対策本部設置（松村防災担当大臣本部長）", source:"内閣府" },
    { id:"s10", datetime:"2024-01-01T18:00", catIndex:3, content:"輪島市朝市通りで大規模火災発生 複数街区に延焼 約200棟焼失", source:"NHK" },
    { id:"s11", datetime:"2024-01-01T18:08", catIndex:0, content:"能登半島沖でM5.8の余震 最大震度5強", source:"気象庁" },
    { id:"s12", datetime:"2024-01-01T20:30", catIndex:1, content:"大津波警報→津波警報に切替（石川・富山・新潟・山形・福井・兵庫）", source:"気象庁" },
    { id:"s13", datetime:"2024-01-01T22:40", catIndex:8, content:"非常災害対策本部設置（総理本部長）全閣僚参加", source:"内閣府" },
    { id:"s14", datetime:"2024-01-02T01:15", catIndex:1, content:"津波警報→津波注意報に引下げ", source:"気象庁" },
    { id:"s15", datetime:"2024-01-02T10:00", catIndex:1, content:"津波注意報全面解除", source:"気象庁" },
    { id:"s16", datetime:"2024-01-02T10:17", catIndex:0, content:"石川県能登地方 M5.6 最大震度5弱の余震", source:"気象庁" },
    { id:"s17", datetime:"2024-01-06T23:20", catIndex:0, content:"能登半島沖 M4.3 最大震度6弱（志賀町）強い余震", source:"気象庁" },
    { id:"s18", datetime:"2024-04-17T23:14", catIndex:0, content:"豊後水道 M6.6 最大震度6弱 愛媛県愛南町・高知県宿毛市で震度6弱 56年ぶりの規模", source:"気象庁" },
    { id:"s19", datetime:"2024-04-17T23:15", catIndex:0, content:"緊急地震速報（警報）発表 地震波検知から5.5秒後 愛媛・高知で震度6弱程度", source:"気象庁" },
    { id:"s20", datetime:"2024-04-17T23:17", catIndex:8, content:"消防庁災害対策本部設置（第3次応急体制）愛媛・高知・大分に被害報告要請", source:"消防庁" },
    { id:"s21", datetime:"2024-04-18T01:44", catIndex:4, content:"緊急消防援助隊の出動要請 広島・大阪・兵庫・岡山から派遣", source:"消防庁" },
    { id:"s22", datetime:"2024-04-25T16:00", catIndex:3, content:"豊後水道地震の被害確定：負傷者16人（重傷2人）、住家一部破損10棟", source:"消防庁" },
    { id:"s23", datetime:"2024-06-03T06:31", catIndex:0, content:"石川県能登地方 M6.0 最大震度5強（輪島市・珠洲市）能登半島地震の余震", source:"気象庁" },
    { id:"s24", datetime:"2024-08-08T16:43", catIndex:0, content:"日向灘 M7.1 最大震度6弱（宮崎県日南市）南海トラフ想定震源域内で発生", source:"気象庁" },
    { id:"s25", datetime:"2024-08-08T16:44", catIndex:1, content:"津波注意報発表（高知・愛媛・大分・宮崎・鹿児島）宮崎港で51cm観測", source:"気象庁" },
    { id:"s26", datetime:"2024-08-08T17:00", catIndex:8, content:"南海トラフ地震臨時情報（調査中）発表 評価検討会を臨時開催", source:"気象庁" },
    { id:"s27", datetime:"2024-08-08T19:15", catIndex:8, content:"南海トラフ地震臨時情報（巨大地震注意）発表 29都府県707市町村が対象", source:"気象庁" },
    { id:"s28", datetime:"2024-08-08T22:00", catIndex:1, content:"津波注意報解除（宮崎県）全ての津波注意報解除", source:"気象庁" },
    { id:"s29", datetime:"2024-08-15T17:00", catIndex:8, content:"南海トラフ臨時情報「特別な注意の呼びかけ」終了 1週間経過", source:"内閣府" },
    { id:"s30", datetime:"2024-11-26T22:47", catIndex:0, content:"石川県西方沖 M6.6 最大震度5弱 能登半島地震の誘発地震（震源域の西側）", source:"気象庁" },
    { id:"s31", datetime:"2025-01-13T21:19", catIndex:0, content:"日向灘 M6.6 震度5弱 津波注意報発表（宮崎・高知）23cm観測", source:"気象庁" },
    { id:"s32", datetime:"2025-07-03T16:13", catIndex:0, content:"トカラ列島近海 M5.5 最大震度6弱 群発地震活動の一環", source:"気象庁" },
    { id:"s33", datetime:"2025-11-25T18:01", catIndex:0, content:"熊本県阿蘇地方 M5.8 最大震度5強 負傷者1人", source:"気象庁" },
    { id:"s34", datetime:"2025-12-08T23:15", catIndex:0, content:"青森県東方沖 M7.5（速報M7.6）最大震度6強（八戸市）北海道〜近畿で有感", source:"気象庁" },
    { id:"s35", datetime:"2025-12-08T23:15", catIndex:0, content:"緊急地震速報（警報）発表 地震波検知から4.1秒後 震度6強程度と予測", source:"気象庁" },
    { id:"s36", datetime:"2025-12-08T23:17", catIndex:1, content:"津波注意報発表（北海道太平洋沿岸中部・青森太平洋沿岸・岩手）", source:"気象庁" },
    { id:"s37", datetime:"2025-12-08T23:23", catIndex:1, content:"津波警報に切替（北海道太平洋沿岸中部・青森太平洋沿岸・岩手）最大予想3m", source:"気象庁" },
    { id:"s38", datetime:"2025-12-08T23:25", catIndex:0, content:"長周期地震動階級3を観測（青森県三八上北）", source:"気象庁" },
    { id:"s39", datetime:"2025-12-08T23:48", catIndex:1, content:"八戸港に津波第1波到達", source:"気象庁" },
    { id:"s40", datetime:"2025-12-08T23:49", catIndex:8, content:"青森県災害対策本部設置", source:"青森県" },
    { id:"s41", datetime:"2025-12-09T00:53", catIndex:1, content:"八戸港で最大波40cm観測 久慈港で64cm", source:"気象庁" },
    { id:"s42", datetime:"2025-12-09T02:00", catIndex:8, content:"北海道・三陸沖後発地震注意情報発表（初の発表）", source:"気象庁" },
    { id:"s43", datetime:"2025-12-09T02:45", catIndex:1, content:"津波警報→津波注意報に切替", source:"気象庁" },
    { id:"s44", datetime:"2025-12-09T03:00", catIndex:8, content:"災害救助法適用（青森県12市町村）", source:"内閣府" },
    { id:"s45", datetime:"2025-12-09T06:20", catIndex:1, content:"津波注意報全面解除", source:"気象庁" },
    { id:"s46", datetime:"2025-12-12T11:44", catIndex:0, content:"青森県東方沖 M6.9 震度4 津波注意報発表（北海道〜宮城）", source:"気象庁" },
    { id:"s47", datetime:"2025-12-16T15:00", catIndex:3, content:"青森県東方沖地震の被害確定：負傷者46人（重傷2人）、住家全壊1棟・一部破損47棟", source:"消防庁" },
    { id:"s48", datetime:"2026-01-06T10:18", catIndex:0, content:"島根県東部 M6.4 最大震度5強 負傷者15人 住家一部損壊114棟", source:"気象庁" },
    { id:"s49", datetime:"2026-04-20T16:52", catIndex:0, content:"三陸沖 M7.7 最大震度5強（青森県階上町）北海道〜近畿で有感", source:"気象庁" },
    { id:"s50", datetime:"2026-04-20T16:53", catIndex:0, content:"緊急地震速報（警報）発表 地震波検知から19.8秒後", source:"気象庁" },
    { id:"s51", datetime:"2026-04-20T16:55", catIndex:1, content:"津波警報発表（北海道太平洋沿岸中部・岩手県）津波注意報（青森・宮城・福島）", source:"気象庁" },
    { id:"s52", datetime:"2026-04-20T17:08", catIndex:1, content:"青森県太平洋沿岸を津波注意報→津波警報に切替", source:"気象庁" },
    { id:"s53", datetime:"2026-04-20T17:10", catIndex:1, content:"宮古港に津波第1波到達 40cm観測", source:"気象庁" },
    { id:"s54", datetime:"2026-04-20T17:26", catIndex:1, content:"久慈港に津波到達 最大79cm観測", source:"気象庁" },
    { id:"s55", datetime:"2026-04-20T19:30", catIndex:8, content:"北海道・三陸沖後発地震注意情報発表（2度目）", source:"気象庁" },
    { id:"s56", datetime:"2026-04-20T20:15", catIndex:1, content:"津波警報→津波注意報に切替", source:"気象庁" },
    { id:"s57", datetime:"2026-04-20T23:45", catIndex:1, content:"津波注意報全面解除", source:"気象庁" },
    { id:"s58", datetime:"2026-06-25T07:30", catIndex:0, content:"岩手県沖 M7.2（速報M6.9）最大震度6強（青森県階上町）津波の心配なし", source:"気象庁" },
    { id:"s59", datetime:"2026-06-25T07:30", catIndex:0, content:"緊急地震速報（警報）発表 地震波検知から4.7秒後", source:"気象庁" },
    { id:"s60", datetime:"2026-06-25T07:32", catIndex:8, content:"官邸対策室設置 総理指示「被害状況把握・救命救助に全力」", source:"首相官邸" },
    { id:"s61", datetime:"2026-06-25T09:00", catIndex:3, content:"岩手県沖地震：負傷者2人 原子力施設に異常なし", source:"消防庁" },
    { id:"s62", datetime:"2026-06-26T22:29", catIndex:0, content:"山梨県東部・富士五湖 M5.6 最大震度6弱（富士河口湖町）津波なし", source:"気象庁" },
    { id:"s63", datetime:"2026-07-28T16:27", catIndex:0, content:"【本震】熊本県熊本地方 M7.1 最大震度7（宇城市・氷川町）深さ16km 北陸地方から九州地方にかけて有感 長周期地震動階級4", source:"気象庁" },
    { id:"s64", datetime:"2026-07-28T16:29", catIndex:1, content:"津波注意報発表（有明・八代海）最大予想高さ1m", source:"気象庁" },
    { id:"s65", datetime:"2026-07-28T16:29", catIndex:0, content:"熊本県熊本地方 M4.8 最大震度5弱の余震", source:"気象庁" },
    { id:"s66", datetime:"2026-07-28T17:00", catIndex:8, content:"官邸対策室設置 総理指示「早急な被害把握・救命救助を最優先」", source:"首相官邸" },
    { id:"s67", datetime:"2026-07-28T17:08", catIndex:0, content:"熊本県天草・芦北地方 M6.1 最大震度5弱", source:"気象庁" },
    { id:"s68", datetime:"2026-07-28T17:30", catIndex:8, content:"気象庁が「令和8年熊本地震」と命名 ポータルサイト開設", source:"気象庁" },
    { id:"s69", datetime:"2026-07-28T18:00", catIndex:6, content:"JR九州 九州新幹線（博多〜鹿児島中央）全線運転見合わせ 在来線4事業者6路線", source:"NHK" },
    { id:"s70", datetime:"2026-07-28T18:10", catIndex:1, content:"津波注意報解除（有明・八代海）", source:"気象庁" },
    { id:"s71", datetime:"2026-07-28T18:15", catIndex:6, content:"八代駅で貨物列車が脱線し横転（乗客なし）", source:"NHK" },
    { id:"s72", datetime:"2026-07-28T19:03", catIndex:0, content:"熊本県熊本地方 M4.2 最大震度5弱", source:"気象庁" },
    { id:"s73", datetime:"2026-07-28T19:15", catIndex:3, content:"八代市の植柳橋の一部が川に崩落", source:"NHK" },
    { id:"s74", datetime:"2026-07-28T21:00", catIndex:8, content:"気象庁災害対策本部設置", source:"気象庁" },
    { id:"s75", datetime:"2026-07-28T23:00", catIndex:8, content:"熊本県知事が自衛隊に災害派遣要請 約4,600名態勢", source:"内閣府" },
    { id:"s76", datetime:"2026-07-28T23:30", catIndex:8, content:"非常災害対策本部設置（総理本部長）第1回会議開催", source:"内閣府" },
    { id:"s77", datetime:"2026-07-29T08:30", catIndex:3, content:"人的被害（調査中含む）：死者13人・重傷者7人・軽傷者29人 避難者9,186人（5県506箇所）", source:"首相官邸" },
    { id:"s78", datetime:"2026-07-29T07:00", catIndex:5, content:"停電約36,900戸・断水約84,000戸・ガス供給停止約9,500戸・通信障害 熊本市等で火災8件（鎮火済み）", source:"首相官邸" },
    { id:"s79", datetime:"2026-07-29T07:00", catIndex:6, content:"高速道路2路線13区間通行止め 熊本空港発着14便欠航", source:"首相官邸" },
    { id:"s80", datetime:"2026-07-29T08:30", catIndex:4, content:"イオンモール熊本でガス爆発 警察約130名・消防約450名・自衛隊約170名で捜索救助 8名救助（うち2名死亡）", source:"首相官邸" },
    { id:"s81", datetime:"2026-07-29T08:30", catIndex:4, content:"日本製紙八代工場で煙突倒壊 3名救助（うち1名心肺停止）", source:"首相官邸" },
    { id:"s82", datetime:"2026-07-29T13:30", catIndex:8, content:"第2回非常災害対策本部会議 政府調査団（津島防災担当副大臣）を熊本県へ派遣", source:"首相官邸" },
    { id:"s83", datetime:"2026-07-29T22:19", catIndex:0, content:"熊本県天草・芦北地方 M5.8 最大震度5弱", source:"気象庁" },
  ];
  const seedNote = {
    id: seedId,
    title: "日本の主な大地震 (2024.1-2026.7)",
    createdAt: now,
    events: seedEvents,
  };
  return {
    notes: [seedNote],
    currentNoteId: seedId,
  };
}
let data = loadData();
let currentScreen = "notes";
let activeFilters = CATEGORIES.map(() => true);
let editingEventId = null;
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && Array.isArray(d.notes) && d.notes.length > 0 && d.notes.every(n => n.id && n.title && Array.isArray(n.events))) {
        return d;
      }
    }
  } catch (e) {}
  return defaultData();
}
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function currentNote() {
  if (!data.currentNoteId) return null;
  return data.notes.find(n => n.id === data.currentNoteId) || null;
}
function navigate(screen) {
  currentScreen = screen;
  document.querySelectorAll("nav button").forEach(b => {
    b.classList.toggle("active", b.dataset.screen === screen);
  });
  render();
}
function render() {
  const main = document.getElementById("screen");
  switch (currentScreen) {
    case "notes": renderNotes(main); break;
    case "events": renderEvents(main); break;
    case "timeline": renderTimeline(main); break;
    case "export": renderExport(main); break;
  }
}
function renderNotes(main) {
  let html = '<div class="card"><h2>災害ノートの管理</h2><div class="form-group"><label>災害名</label><input type="text" id="note-title" placeholder="例: 能登半島地震" /></div><button class="btn btn-primary" onclick="addNote()">新規作成</button></div><div class="card"><h2>ノート一覧</h2>';
  if (data.notes.length === 0) {
    html += '<div class="empty-state"><p>まだノートがありません。新規作成してください。</p></div>';
  } else {
    html += '<table><thead><tr><th>災害名</th><th>イベント数</th><th>作成日</th><th class="actions"></th></tr></thead><tbody>';
    data.notes.forEach((n, i) => {
      const isCurrent = n.id === data.currentNoteId;
      html += '<tr style="' + (isCurrent ? 'background:#e8eaf6' : '') + '"><td>' + esc(n.title) + (isCurrent ? ' (編集中)' : '') + '</td><td>' + n.events.length + '件</td><td>' + n.createdAt + '</td><td class="actions"><button class="btn btn-primary btn-sm" onclick="selectNote(\'' + n.id + '\')">編集</button><button class="btn btn-danger btn-sm" onclick="deleteNote(\'' + n.id + '\')">削除</button></td></tr>';
    });
    html += '</tbody></table>';
  }
  html += '</div>';
  main.innerHTML = html;
}
function addNote() {
  const input = document.getElementById("note-title");
  const title = input.value.trim();
  if (!title) return;
  const note = { id: Date.now().toString(), title, createdAt: new Date().toLocaleDateString("ja-JP"), events: [] };
  data.notes.push(note);
  data.currentNoteId = note.id;
  input.value = "";
  saveData();
  render();
}
function selectNote(id) {
  data.currentNoteId = id;
  saveData();
  navigate("events");
}
function deleteNote(id) {
  if (!confirm("このノートを削除しますか？")) return;
  data.notes = data.notes.filter(n => n.id !== id);
  if (data.currentNoteId === id) data.currentNoteId = data.notes.length > 0 ? data.notes[0].id : null;
  saveData();
  render();
}
function renderEvents(main) {
  const note = currentNote();
  if (!note) {
    main.innerHTML = '<div class="card empty-state"><p>まず災害ノートを選択してください</p><button class="btn btn-primary mt-16" onclick="navigate(\'notes\')">災害管理へ</button></div>';
    return;
  }
  let html = '<div class="card"><h2>イベント追加 — ' + esc(note.title) + '</h2><div class="form-row"><div class="form-group"><label>日時</label><input type="datetime-local" id="event-datetime" /></div><div class="form-group"><label>カテゴリ</label><select id="event-category">' + CATEGORIES.map((c, i) => '<option value="' + i + '">' + esc(c.label) + '</option>').join("") + '</select></div></div><div class="form-group"><label>内容</label><textarea id="event-content" placeholder="発生した事象を具体的に記述"></textarea></div><div class="form-group"><label>出典URL（任意）</label><input type="url" id="event-source" placeholder="https://..." /></div><button class="btn btn-primary" id="add-event-btn" onclick="addEvent()">' + (editingEventId ? '更新' : '追加') + '</button> <button class="btn btn-secondary" id="cancel-edit-btn" style="' + (editingEventId ? '' : 'display:none') + '" onclick="cancelEdit()">キャンセル</button> <button class="btn btn-secondary" onclick="importCSV()">CSVからインポート</button></div><div class="card"><h2>イベント一覧（降順）</h2>';
  const sorted = [...note.events].sort((a, b) => b.datetime.localeCompare(a.datetime));
  if (sorted.length === 0) {
    html += '<div class="empty-state"><p>まだイベントがありません</p></div>';
  } else {
    html += '<table><thead><tr><th>日時</th><th>カテゴリ</th><th>内容</th><th class="actions"></th></tr></thead><tbody>';
    sorted.forEach(e => {
      html += '<tr><td style="white-space:nowrap">' + esc(e.datetime.replace("T", " ")) + '</td><td><span class="tl-cat cat-' + e.catIndex + '">' + esc(CATEGORIES[e.catIndex].label) + '</span></td><td>' + esc(e.content) + '</td><td class="actions"><button class="btn btn-secondary btn-sm" onclick="editEvent(\'' + e.id + '\')">編集</button> <button class="btn btn-danger btn-sm" onclick="deleteEvent(\'' + e.id + '\')">削除</button></td></tr>';
    });
    html += '</tbody></table>';
  }
  html += '</div>';
  main.innerHTML = html;
}
function addEvent() {
  const note = currentNote();
  const datetime = document.getElementById("event-datetime").value;
  const catIndex = parseInt(document.getElementById("event-category").value);
  const content = document.getElementById("event-content").value.trim();
  const source = document.getElementById("event-source").value.trim();
  if (!datetime || !content) return;
  if (editingEventId) {
    const e = note.events.find(x => x.id === editingEventId);
    if (e) {
      e.datetime = datetime;
      e.catIndex = catIndex;
      e.content = content;
      e.source = source;
    }
    editingEventId = null;
  } else {
    note.events.push({ id: Date.now().toString(), datetime, catIndex, content, source });
  }
  saveData();
  renderEvents(document.getElementById("screen"));
}

function editEvent(id) {
  const note = currentNote();
  const e = note.events.find(x => x.id === id);
  if (!e) return;
  editingEventId = id;
  document.getElementById("event-datetime").value = e.datetime;
  document.getElementById("event-category").value = e.catIndex;
  document.getElementById("event-content").value = e.content;
  document.getElementById("event-source").value = e.source || "";
  document.getElementById("add-event-btn").textContent = "更新";
  document.getElementById("cancel-edit-btn").style.display = "";
  document.getElementById("screen").scrollIntoView({ behavior: "smooth" });
}

function cancelEdit() {
  editingEventId = null;
  renderEvents(document.getElementById("screen"));
}

function parseCSVLine(line) {
  const out = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; } else { inQ = false; }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQ = true;
    } else if (ch === ",") {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function importCSV() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".csv,text/csv";
  input.onchange = () => {
    const f = input.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const note = currentNote();
      if (!note) return;
      const lines = reader.result.split(/\r?\n/).filter(l => l.trim() !== "");
      let added = 0;
      lines.forEach((line, i) => {
        const cols = parseCSVLine(line);
        if (i === 0 && cols[0].includes("日時")) return;
        if (cols.length < 3 || !cols[0].trim() || !cols[2].trim()) return;
        const catLabel = cols[1].trim();
        let idx = CATEGORIES.findIndex(c => c.label === catLabel);
        if (idx < 0) idx = parseInt(catLabel, 10);
        if (isNaN(idx) || idx < 0 || idx > 9) idx = 0;
        note.events.push({
          id: Date.now().toString() + "-" + i,
          datetime: cols[0].trim().replace(" ", "T"),
          catIndex: idx,
          content: cols[2].trim(),
          source: (cols[3] || "").trim(),
        });
        added++;
      });
      if (added > 0) {
        saveData();
        renderEvents(document.getElementById("screen"));
        alert(added + "件のイベントをインポートしました");
      } else {
        alert("インポートできるイベントがありませんでした");
      }
    };
    reader.readAsText(f);
  };
  input.click();
}
function deleteEvent(id) {
  const note = currentNote();
  note.events = note.events.filter(e => e.id !== id);
  saveData();
  renderEvents(document.getElementById("screen"));
}
function esc(s) {
  if (typeof s !== "string") return "";
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}
function renderTimeline(main) {
  const note = currentNote();
  if (!note) {
    main.innerHTML = '<div class="card empty-state"><p>まず災害ノートを選択してください</p><button class="btn btn-primary mt-16" onclick="navigate(\'notes\')">災害管理へ</button></div>';
    return;
  }
  if (note.events.length === 0) {
    main.innerHTML = '<div class="card empty-state"><p>イベントがまだありません</p><button class="btn btn-primary mt-16" onclick="navigate(\'events\')">イベント追加へ</button></div>';
    return;
  }
  let html = '<div class="card"><h2>年表 — ' + esc(note.title) + '</h2><div class="filter-bar no-print">';
  CATEGORIES.forEach((c, i) => {
    html += '<button class="' + (activeFilters[i] ? 'active' : '') + '" onclick="toggleFilter(' + i + ')">' + esc(c.label) + '</button>';
  });
  html += '</div><div class="filter-bar no-print"><input type="text" id="tl-search" placeholder="キーワード検索（内容・出典）" oninput="setSearch(this.value)" /></div>';
  html += '<div class="tl-stats">';
  CATEGORIES.forEach((c, i) => {
    const cnt = note.events.filter(e => e.catIndex === i).length;
    if (cnt > 0) html += '<span class="stat-chip cat-' + i + '">' + esc(c.label) + ' ' + cnt + '</span>';
  });
  html += '</div><div class="timeline">';
  const sorted = [...note.events].sort((a, b) => a.datetime.localeCompare(b.datetime));
  let currentDate = null;
  sorted.forEach(e => {
    if (!activeFilters[e.catIndex]) return;
    const datePart = e.datetime.slice(0, 10);
    if (datePart !== currentDate) {
      currentDate = datePart;
      html += '<div class="tl-date-group">' + esc(datePart) + '</div>';
    }
    const dt = e.datetime.replace("T", " ");
    html += '<div class="tl-item"><div class="tl-time">' + esc(dt) + ' <span class="tl-cat cat-' + e.catIndex + '">' + esc(CATEGORIES[e.catIndex].label) + '</span></div><div class="tl-content">' + esc(e.content) + '</div>' + (e.source ? '<div class="tl-source">出典: ' + esc(e.source) + '</div>' : '') + '</div>';
  });
  html += '</div></div>';
  main.innerHTML = html;
}

function setSearch(value) {
  const q = value.trim().toLowerCase();
  document.querySelectorAll(".tl-item").forEach(it => {
    it.style.display = q === "" || it.textContent.toLowerCase().includes(q) ? "" : "none";
  });
}
function toggleFilter(index) {
  activeFilters[index] = !activeFilters[index];
  renderTimeline(document.getElementById("screen"));
}
function renderExport(main) {
  const note = currentNote();
  if (!note) {
    main.innerHTML = '<div class="card empty-state"><p>まず災害ノートを選択してください</p><button class="btn btn-primary mt-16" onclick="navigate(\'notes\')">災害管理へ</button></div>';
    return;
  }
  if (note.events.length === 0) {
    main.innerHTML = '<div class="card empty-state"><p>イベントがまだありません</p><button class="btn btn-primary mt-16" onclick="navigate(\'events\')">イベント追加へ</button></div>';
    return;
  }
  const sorted = [...note.events].sort((a, b) => a.datetime.localeCompare(b.datetime));
  let mdPreview = "";
  sorted.forEach(e => {
    const dt = e.datetime.replace("T", " ");
    mdPreview += "| " + dt + " | " + CATEGORIES[e.catIndex].label + " | " + e.content + " | " + (e.source || "") + " |\n";
  });
  let html = '<div class="card"><h2>エクスポート — ' + esc(note.title) + '</h2>';
  html += '<button class="btn btn-primary mb-16" onclick="exportCSV()">CSVをダウンロード</button> ';
  html += '<button class="btn btn-primary mb-16" onclick="exportMarkdown()">Markdownをダウンロード</button>';
  html += '<h3 class="mb-16">バックアップ</h3>';
  html += '<button class="btn btn-secondary mb-16" onclick="exportBackup()">全データ保存（JSON）</button> ';
  html += '<button class="btn btn-secondary mb-16" onclick="importBackup()">復元（JSON）</button>';
  html += '<h3>Markdown プレビュー</h3><textarea style="width:100%;height:300px;font-size:0.8rem;font-family:monospace;" readonly>' + mdPreview + '</textarea></div>';
  main.innerHTML = html;
}
function exportCSV() {
  const note = currentNote();
  const sorted = [...note.events].sort((a, b) => a.datetime.localeCompare(b.datetime));
  const bom = "﻿";
  let csv = "日時,カテゴリ,内容,出典URL\n";
  sorted.forEach(e => {
    const dt = e.datetime.replace("T", " ");
    csv += '"' + dt + '","' + CATEGORIES[e.catIndex].label + '","' + e.content.replace(/"/g, '""') + '","' + (e.source || '').replace(/"/g, '""') + '"\n';
  });
  download(bom + csv, note.title + "_クロノロジー.csv", "text/csv;charset=utf-8");
}
function exportMarkdown() {
  const note = currentNote();
  const sorted = [...note.events].sort((a, b) => a.datetime.localeCompare(b.datetime));
  let md = "# " + note.title + " クロノロジー\n\n| 日時 | カテゴリ | 内容 | 出典 |\n|------|---------|------|------|\n";
  sorted.forEach(e => {
    const dt = e.datetime.replace("T", " ");
    md += "| " + dt + " | " + CATEGORIES[e.catIndex].label + " | " + e.content + " | " + (e.source || "") + " |\n";
  });
  download(md, note.title + "_クロノロジー.md", "text/markdown;charset=utf-8");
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

function exportBackup() {
  download(JSON.stringify(data, null, 2), "chronology-backup.json", "application/json");
}

function importBackup() {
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
        if (d && Array.isArray(d.notes) && d.notes.length > 0 && d.notes.every(n => n.id && n.title && Array.isArray(n.events))) {
          data = d;
          saveData();
          navigate("notes");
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
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("nav button").forEach(b => {
    b.addEventListener("click", () => navigate(b.dataset.screen));
  });
  navigate("notes");
});
