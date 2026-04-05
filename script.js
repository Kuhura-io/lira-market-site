import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const MARKET_LAYOUT = [
  { row: 4, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И"], containers: 30 },
  { row: 5, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И"], containers: 34 },
  { row: 6, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И"], containers: 40 },
  { row: 7, sections: ["А", "Б", "В", "Г", "Д"], containers: 24 },
  { row: 8, sections: ["А", "Б", "В", "Г", "Д"], containers: 24 },
  { row: 9, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л", "М"], containers: 46 },
  { row: 10, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л"], containers: 46 },
  { row: 11, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л"], containers: 46 },
  { row: 12, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л", "М"], containers: 46 },
  { row: 13, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л", "М"], containers: 46 },
  { row: 14, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л"], containers: 46 },
  { row: 15, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л"], containers: 46 },
  { row: 16, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л"], containers: 46 },
  { row: 17, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л", "М"], containers: 46 },
  { row: 18, sections: ["А"], containers: 22 },
  { row: 19, sections: ["А"], containers: 24 },
  { row: 20, sections: ["А"], containers: 22 },
  { row: 21, sections: ["А"], containers: 20 },
  { row: 22, sections: ["А"], containers: 20 },
  { row: 23, sections: ["А"], containers: 20 },
  { row: 24, sections: ["А"], containers: 18 },
  { row: 25, sections: ["А"], containers: 18 },
  { row: 26, sections: ["А"], containers: 18 },
  { row: 28, sections: ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И"], containers: 32 },
  { row: 29, sections: ["А", "Б", "В", "Г", "Д"], containers: 22 }
];

const ROW_MAP_LAYOUT = [
  { row: 4, x: 4, y: 11, w: 22, h: 9 },
  { row: 5, x: 4, y: 21, w: 22, h: 9 },
  { row: 6, x: 4, y: 31, w: 22, h: 9 },
  { row: 7, x: 27, y: 21, w: 11, h: 18 },
  { row: 8, x: 27, y: 40, w: 11, h: 9 },
  { row: 28, x: 4, y: 41, w: 22, h: 8 },

  { row: 24, x: 42, y: 7, w: 11, h: 8 },
  { row: 25, x: 54, y: 7, w: 11, h: 8 },
  { row: 26, x: 66, y: 7, w: 11, h: 8 },
  { row: 21, x: 42, y: 16, w: 11, h: 8 },
  { row: 22, x: 54, y: 16, w: 11, h: 8 },
  { row: 23, x: 66, y: 16, w: 11, h: 8 },
  { row: 18, x: 42, y: 25, w: 11, h: 8 },
  { row: 19, x: 54, y: 25, w: 11, h: 8 },
  { row: 20, x: 66, y: 25, w: 11, h: 8 },

  { row: 9, x: 40, y: 40, w: 19, h: 9 },
  { row: 12, x: 60, y: 40, w: 19, h: 9 },
  { row: 15, x: 80, y: 40, w: 16, h: 9 },
  { row: 10, x: 40, y: 50, w: 19, h: 9 },
  { row: 13, x: 60, y: 50, w: 19, h: 9 },
  { row: 16, x: 80, y: 50, w: 16, h: 9 },
  { row: 11, x: 40, y: 60, w: 19, h: 9 },
  { row: 14, x: 60, y: 60, w: 19, h: 9 },
  { row: 17, x: 80, y: 60, w: 16, h: 9 },

  { row: 29, x: 83, y: 30, w: 13, h: 9 }
];

const MARKET_DATA = Object.fromEntries(MARKET_LAYOUT.map(({ row, sections }) => [row, sections]));
const ROW_ORDER = [
  4, 5, 6, 7, 8, 28,
  24, 25, 26,
  21, 22, 23,
  18, 19, 20,
  9, 12, 15,
  10, 13, 16,
  11, 14, 17,
  29
];
const ROW_META = Object.fromEntries(MARKET_LAYOUT.map(({ row, containers }) => [row, { containers }]));
const PRICE = 60000;
const DISCOUNTS = {1: 0, 3: 5, 6: 10, 12: 15};
const SUPABASE_TABLE = "zayavki";
const SUPABASE_SYNC_INTERVAL_MS = 15000;
const SUPABASE_URL = document.querySelector('meta[name="supabase-url"]')?.content?.trim() || "";
const SUPABASE_PUBLISHABLE_KEY =
  document.querySelector('meta[name="supabase-publishable-key"]')?.content?.trim() ||
  document.querySelector('meta[name="supabase-anon-key"]')?.content?.trim() ||
  "";
const APPLICATION_STATES = {
  pending: { label: "Ожидает звонка", short: "Ожидает", className: "pending" },
  in_progress: { label: "В обработке", short: "В работе", className: "processing" },
  completed: { label: "Оформлена", short: "Оформлена", className: "completed" },
  rejected: { label: "Отменена", short: "Отменена", className: "rejected" }
};

const STORAGE = {
  market: "lira_market_glass_v1",
  favorites: "lira_favorites_glass_v1",
  history: "lira_history_glass_v1",
  applications: "lira_applications_glass_v1",
  clientToken: "lira_client_token_v1"
};

const state = {
  market: {},
  currentStep: 1,
  currentRow: null,
  currentSection: null,
  selectedContainer: null,
  selectedMonths: 1,
  containerFilter: "all",
  containerView: "visual",
  favorites: new Set(),
  history: [],
  applications: [],
  lastApplication: null,
  supabase: null,
  supabaseUserId: "",
  clientToken: "",
  sheetMode: "mini",
  notifyContainer: null,
  rowQuery: ""
};

const $ = (id) => document.getElementById(id);

const el = {
  heroTotal: $("heroTotal"),
  heroFree: $("heroFree"),
  heroRows: $("heroRows"),
  goMap: $("goMap"),
  statusBar: $("statusBar"),
  applicationStatus: $("applicationStatus"),
  stepBtn1: $("stepBtn1"),
  stepBtn2: $("stepBtn2"),
  stepBtn3: $("stepBtn3"),
  marketMiniMap: $("marketMiniMap"),
  rowSearchInput: $("rowSearchInput"),
  sectionsList: $("sectionsList"),
  containerViewRoot: $("containerViewRoot"),
  view1: $("view1"),
  view2: $("view2"),
  view3: $("view3"),
  sectionTitle: $("sectionTitle"),
  sectionSub: $("sectionSub"),
  containerTitle: $("containerTitle"),
  containerSub: $("containerSub"),
  backToRows: $("backToRows"),
  backToSections: $("backToSections"),
  historyList: $("historyList"),
  searchOpen: $("searchOpen"),
  searchOverlay: $("searchOverlay"),
  searchClose: $("searchClose"),
  searchInput: $("searchInput"),
  searchResults: $("searchResults"),
  applicationsOpen: $("applicationsOpen"),
  applicationsCount: $("applicationsCount"),
  favOpen: $("favOpen"),
  favCount: $("favCount"),
  sheetBackdrop: $("sheetBackdrop"),
  applySheet: $("applySheet"),
  applyBody: $("applyBody"),
  sheetHandle: $("sheetHandle"),
  favSheet: $("favSheet"),
  favBody: $("favBody"),
  applicationsSheet: $("applicationsSheet"),
  applicationsBody: $("applicationsBody"),
  notifySheet: $("notifySheet"),
  notifyBody: $("notifyBody"),
  managerSheet: $("managerSheet"),
  managerBody: $("managerBody"),
  toasts: $("toasts"),
  floatingCall: $("floatingCall"),
  managerBtn: $("managerBtn"),
  swipeIndicator: $("swipeIndicator")
};

function randomStatus() {
  const r = Math.random();
  if (r < 0.65) return "free";
  if (r < 0.9) return "busy";
  return "reserved";
}

function generateMarketData() {
  const market = {};
  Object.keys(MARKET_DATA).forEach((row) => {
    const perSectionCount = ROW_META[row]?.containers || 46;
    market[row] = {};
    MARKET_DATA[row].forEach((sec) => {
      market[row][sec] = Array.from({ length: perSectionCount }, (_, i) => ({
        id: `${row}${sec}-${i + 1}`,
        num: i + 1,
        status: randomStatus()
      }));
    });
  });
  return market;
}

function loadState() {
  const marketRaw = localStorage.getItem(STORAGE.market);
  state.market = marketRaw ? JSON.parse(marketRaw) : generateMarketData();
  state.favorites = new Set(JSON.parse(localStorage.getItem(STORAGE.favorites) || "[]"));
  state.history = JSON.parse(localStorage.getItem(STORAGE.history) || "[]");
  state.clientToken = getOrCreateClientToken();
  state.applications = JSON.parse(localStorage.getItem(STORAGE.applications) || "[]").map((app) => ({
    ...app,
    status: APPLICATION_STATES[app.status] ? app.status : "pending",
    updatedAt: app.updatedAt || app.createdAt || new Date().toISOString()
  }));
  syncMarketStatusByApplications();
  saveState();
}

function saveState() {
  localStorage.setItem(STORAGE.market, JSON.stringify(state.market));
  localStorage.setItem(STORAGE.favorites, JSON.stringify([...state.favorites]));
  localStorage.setItem(STORAGE.history, JSON.stringify(state.history.slice(0, 10)));
  localStorage.setItem(STORAGE.applications, JSON.stringify(state.applications.slice(0, 40)));
}

function getStats() {
  let total = 0;
  let free = 0;
  let busy = 0;
  let reserved = 0;

  Object.keys(state.market).forEach((row) => {
    Object.keys(state.market[row]).forEach((sec) => {
      state.market[row][sec].forEach((c) => {
        total += 1;
        if (c.status === "free") free += 1;
        if (c.status === "busy") busy += 1;
        if (c.status === "reserved") reserved += 1;
      });
    });
  });

  return { total, free, busy, reserved };
}

function getActiveApplications() {
  return state.applications
    .filter((app) => app.status === "pending" || app.status === "in_progress")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function getContainerApplication(containerId) {
  return state.applications
    .filter((app) => app.containerId === containerId && (app.status === "pending" || app.status === "in_progress"))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0] || null;
}

function getApplicationState(status) {
  return APPLICATION_STATES[status] || APPLICATION_STATES.pending;
}

function getOrCreateClientToken() {
  const savedToken = localStorage.getItem(STORAGE.clientToken);
  if (savedToken) return savedToken;
  const token = `client_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
  localStorage.setItem(STORAGE.clientToken, token);
  return token;
}

function normalizeApplicationStatus(status) {
  if (!status) return "pending";
  const normalized = String(status).toLowerCase();
  const map = {
    pending: "pending",
    new: "pending",
    in_progress: "in_progress",
    processing: "in_progress",
    contacted: "in_progress",
    completed: "completed",
    approved: "completed",
    done: "completed",
    rejected: "rejected",
    canceled: "rejected",
    cancelled: "rejected"
  };
  return map[normalized] || "pending";
}

function mapSupabaseApplication(row) {
  const appId = row.id ? String(row.id).replace(/-/g, "").slice(0, 8).toUpperCase() : `LR-${Date.now().toString().slice(-6)}`;
  return {
    id: `LR-${appId}`,
    containerId: row.container_id,
    row: String(row.row),
    section: row.section,
    months: Number(row.months || 1),
    total: Number(row.total || 0),
    phone: row.phone || "",
    status: normalizeApplicationStatus(row.status),
    createdAt: row.created_at || new Date().toISOString(),
    updatedAt: row.updated_at || row.created_at || new Date().toISOString()
  };
}

function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
}

async function initSupabase() {
  if (!isSupabaseConfigured()) return false;
  state.supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true }
  });

  const { data: sessionData, error: sessionError } = await state.supabase.auth.getSession();
  if (sessionError) {
    console.error("Supabase session error:", sessionError.message);
  }

  if (!sessionData?.session?.user?.id) {
    const { data: authData, error: authError } = await state.supabase.auth.signInAnonymously();
    if (authError) {
      console.error("Supabase anonymous auth error:", authError.message);
      showToast("Не удалось авторизовать пользователя для статусов заявок");
      return false;
    }
    state.supabaseUserId = authData.user?.id || "";
  } else {
    state.supabaseUserId = sessionData.session.user.id;
  }

  await syncApplicationsFromSupabase();
  return true;
}

function syncMarketStatusByApplications() {
  state.applications.forEach((app) => {
    if (app.status === "pending" || app.status === "in_progress") {
      setContainerStatusById(app.containerId, "reserved");
    }
    if (app.status === "completed") {
      setContainerStatusById(app.containerId, "busy");
    }
  });
}

async function syncApplicationsFromSupabase({ silent = false } = {}) {
  if (!state.supabase || !state.supabaseUserId) return;

  const { data, error } = await state.supabase
    .from(SUPABASE_TABLE)
    .select("id, user_id, container_id, row, section, months, total, phone, status, created_at, updated_at")
    .eq("user_id", state.supabaseUserId)
    .order("created_at", { ascending: false })
    .limit(40);

  if (error) {
    if (!silent) showToast("Не удалось загрузить статусы заявок");
    console.error("Supabase fetch error:", error.message);
    return;
  }

  state.applications = (data || []).map(mapSupabaseApplication);
  syncMarketStatusByApplications();
  saveState();
  updateApplicationsCount();
  renderApplicationStatusPanel();
  if (el.applicationsSheet.classList.contains("open")) renderApplicationsSheet();
  if (state.currentStep === 3) renderStep3();
}

function setContainerStatusById(containerId, status) {
  const data = getRowSectionById(containerId);
  if (!data || !state.market[data.row] || !state.market[data.row][data.section]) return;
  const target = state.market[data.row][data.section].find((item) => item.id === containerId);
  if (target) target.status = status;
}

function updateApplicationsCount() {
  if (!el.applicationsCount) return;
  const activeCount = getActiveApplications().length;
  el.applicationsCount.textContent = String(activeCount);
}

async function createPendingApplication(containerId, payload) {
  const rowSection = getRowSectionById(containerId);
  if (!rowSection) return null;
  const price = priceByMonths(state.selectedMonths);

  if (state.supabase) {
    if (!state.supabaseUserId) {
      throw new Error("Нет авторизации в Supabase");
    }

    const { data, error } = await state.supabase
      .from(SUPABASE_TABLE)
      .insert({
        user_id: state.supabaseUserId,
        container_id: containerId,
        row: rowSection.row,
        section: rowSection.section,
        months: state.selectedMonths,
        total: price.total,
        phone: payload.phone,
        name: payload.name,
        email: payload.email || null,
        start_date: payload.startDate || null,
        comment: payload.comment || null,
        status: "pending"
      })
      .select("id, user_id, container_id, row, section, months, total, phone, status, created_at, updated_at")
      .single();

    if (error) {
      throw new Error(error.message || "Ошибка сохранения заявки");
    }

    const application = mapSupabaseApplication(data);
    state.lastApplication = application;
    await syncApplicationsFromSupabase({ silent: true });
    return application;
  }

  const offlineApplication = {
    id: `LR-${Date.now().toString().slice(-6)}`,
    containerId,
    row: rowSection.row,
    section: rowSection.section,
    months: state.selectedMonths,
    total: price.total,
    phone: payload.phone,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  state.applications.unshift(offlineApplication);
  state.lastApplication = offlineApplication;
  return offlineApplication;
}

function renderApplicationStatusPanel() {
  if (!el.applicationStatus) return;
  updateApplicationsCount();
  const active = getActiveApplications();

  if (!active.length) {
    const setupHint = state.supabase
      ? "После отправки заявки здесь появится ее статус."
      : "Подключите Supabase в head (meta supabase-url и supabase-publishable-key), чтобы видеть статус в реальном времени.";
    el.applicationStatus.innerHTML = `<div class="application-status-empty">${setupHint}</div>`;
    return;
  }

  const items = active.slice(0, 3).map((app) => {
    const appState = getApplicationState(app.status);
    return `
    <article class="application-item">
      <div>
        <strong>${app.containerId}</strong>
        <div class="application-item-sub">Ряд ${app.row} · Секция ${app.section}</div>
      </div>
      <span class="application-pill ${appState.className}">${appState.short}</span>
    </article>
  `;
  }).join("");

  el.applicationStatus.innerHTML = `
    <div class="application-status-head">
      <strong>Мои заявки: ${active.length}</strong>
      <span>Ожидайте, с вами скоро свяжутся.</span>
    </div>
    <div class="application-list">${items}</div>
    <button class="status-link-btn" id="openApplicationsInline">Посмотреть все заявки</button>
  `;

  $("openApplicationsInline")?.addEventListener("click", () => {
    renderApplicationsSheet();
    openSheet("applications");
  });
}

function renderApplicationsSheet() {
  if (!el.applicationsBody) return;

  if (!state.applications.length) {
    el.applicationsBody.innerHTML = `
      <h3 style="margin:0 0 8px;">Мои заявки</h3>
      <p style="color:rgba(255,255,255,0.62);">Заявок пока нет.</p>
    `;
    return;
  }

  const items = [...state.applications]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((app) => {
      const stateInfo = getApplicationState(app.status);
      return `
        <article class="application-item application-item-full">
          <div>
            <strong>${app.id}</strong>
            <div class="application-item-sub">${app.containerId} · Ряд ${app.row} · Секция ${app.section}</div>
            <div class="application-item-sub">Срок: ${app.months} мес · ${app.total.toLocaleString("ru-RU")} ₽</div>
          </div>
          <span class="application-pill ${stateInfo.className}">${stateInfo.label}</span>
        </article>
      `;
    })
    .join("");

  el.applicationsBody.innerHTML = `
    <h3 style="margin:0 0 10px;">Мои заявки</h3>
    <div style="font-size:12px;color:rgba(255,255,255,0.62);margin-bottom:8px;">Статусы обновляются менеджером в Supabase.</div>
    <div class="application-list">${items}</div>
  `;
}

function animateCounter(node, target, duration = 2000) {
  const start = performance.now();
  const from = 0;
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    node.textContent = Math.floor(from + (target - from) * p).toLocaleString("ru-RU");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function updateHeaderCounters(animated = false) {
  const stats = getStats();
  const rowsTotal = ROW_ORDER.length;
  if (animated) {
    animateCounter(el.heroTotal, stats.total);
    animateCounter(el.heroFree, stats.free);
    animateCounter(el.heroRows, rowsTotal);
  } else {
    el.heroTotal.textContent = stats.total.toLocaleString("ru-RU");
    el.heroFree.textContent = stats.free.toLocaleString("ru-RU");
    el.heroRows.textContent = String(rowsTotal);
  }

  el.statusBar.innerHTML = `
    <div><strong>${stats.total}</strong>Всего</div>
    <div><strong>${stats.free}</strong>Свободно</div>
    <div><strong>${stats.busy}</strong>Занято</div>
    <div><strong>${stats.reserved}</strong>Бронь</div>
    <div class="status-online"><span class="dot-online"></span>Данные актуальны</div>
  `;
}

function rowStats(row) {
  const sections = state.market[row];
  let total = 0;
  let free = 0;
  Object.keys(sections).forEach((sec) => {
    sections[sec].forEach((c) => {
      total += 1;
      if (c.status === "free") free += 1;
    });
  });
  return { total, free, pctFree: Math.round((free / total) * 100) };
}

function sectionStats(row, sec) {
  const arr = state.market[row][sec];
  const free = arr.filter((c) => c.status === "free").length;
  const pctFree = Math.round((free / arr.length) * 100);
  return { free, total: arr.length, pctFree };
}

function statusClass(status) {
  if (status === "free") return "glass-free";
  if (status === "busy") return "glass-busy";
  return "glass-reserved";
}

function statusText(status) {
  if (status === "free") return "Свободен";
  if (status === "busy") return "Занят";
  return "Бронь";
}

function ratingByPosition(num) {
  if (num === 1 || num === 46) return "Угловой";
  if ((num >= 2 && num <= 5) || (num >= 42 && num <= 45)) return "Хорошее место";
  return "Стандарт";
}

function rowHeatClass(pctFree) {
  if (pctFree > 70) return "row-heat-high";
  if (pctFree >= 40) return "row-heat-mid";
  return "row-heat-low";
}

function rowTintClass(row) {
  const blueRows = new Set([10, 11, 18, 19, 20, 21, 22, 23, 24, 25, 26]);
  const greenRows = new Set([8, 9, 28, 29]);
  if (blueRows.has(Number(row))) return "tint-blue";
  if (greenRows.has(Number(row))) return "tint-green";
  return "tint-pink";
}

function normalizeSectionLetter(section) {
  const value = (section || "").toUpperCase();
  const map = {
    A: "А",
    B: "Б",
    V: "В",
    G: "Г",
    D: "Д",
    E: "Е",
    J: "Ж",
    Z: "З",
    I: "И",
    K: "К",
    L: "Л",
    M: "М"
  };
  if (map[value]) return map[value];
  return /[А-Я]/.test(value) ? value : "";
}

function openRowSelection(row, sourceNode = null, event = null) {
  if (sourceNode && event) rippleEffect(sourceNode, event);
  if (navigator.vibrate) navigator.vibrate(10);

  state.currentRow = String(row);
  const sections = MARKET_DATA[state.currentRow] || [];

  if (sections.length === 1) {
    state.currentSection = sections[0];
    renderStep3();
    setStep(3, "left");
    return;
  }

  renderStep2();
  setStep(2, "left");
}

function renderMapRows(filteredRows) {
  if (!el.marketMiniMap) return;
  const allowed = new Set(filteredRows.map(String));
  el.marketMiniMap.innerHTML = "";

  if (!filteredRows.length) {
    el.marketMiniMap.innerHTML = '<div class="rows-empty glass">Ряд не найден. Введите другой номер.</div>';
    return;
  }

  const canvas = document.createElement("div");
  canvas.className = "mini-map-canvas";

  const roadFragments = [
    { x: 2, y: 35, w: 94, h: 2 },
    { x: 2, y: 48, w: 94, h: 2 },
    { x: 2, y: 69, w: 94, h: 2 },
    { x: 38, y: 4, w: 2, h: 68 },
    { x: 78, y: 4, w: 2, h: 68 }
  ];

  roadFragments.forEach((road) => {
    const lane = document.createElement("div");
    lane.className = "mini-map-road";
    lane.style.left = `${road.x}%`;
    lane.style.top = `${road.y}%`;
    lane.style.width = `${road.w}%`;
    lane.style.height = `${road.h}%`;
    canvas.appendChild(lane);
  });

  ROW_MAP_LAYOUT.forEach((node, idx) => {
    if (!MARKET_DATA[node.row]) return;
    const btn = document.createElement("button");
    const isCompact = node.h <= 8 || node.w <= 11;
    const isDimmed = !allowed.has(String(node.row));
    btn.className = `mini-map-row ${rowTintClass(node.row)} ${isCompact ? "is-compact" : ""} ${isDimmed ? "is-dimmed" : ""}`;
    btn.disabled = isDimmed;
    btn.style.left = `${node.x}%`;
    btn.style.top = `${node.y}%`;
    btn.style.width = `${node.w}%`;
    btn.style.height = `${node.h}%`;
    btn.style.setProperty("--row-delay", `${idx * 28}ms`);
    btn.title = `Ряд ${node.row}`;
    btn.innerHTML = `
      <span class="mini-map-row-num">${node.row}</span>
      <span class="mini-map-row-modules" aria-hidden="true"></span>
    `;
    btn.addEventListener("click", (event) => openRowSelection(node.row, btn, event));
    canvas.appendChild(btn);
  });

  const shoesLabel = document.createElement("div");
  shoesLabel.className = "mini-map-label shoes";
  shoesLabel.textContent = "Мир обуви";
  canvas.appendChild(shoesLabel);

  const fabricsLabel = document.createElement("div");
  fabricsLabel.className = "mini-map-label fabrics";
  fabricsLabel.textContent = "Мир тканей";
  canvas.appendChild(fabricsLabel);

  el.marketMiniMap.appendChild(canvas);
}

function renderStepButtons() {
  [el.stepBtn1, el.stepBtn2, el.stepBtn3].forEach((btn, idx) => {
    const step = idx + 1;
    btn.classList.remove("active", "done");
    btn.querySelector(".step-circle").textContent = step;
    if (state.currentStep === step) btn.classList.add("active");
    if (state.currentStep > step) {
      btn.classList.add("done");
      btn.querySelector(".step-circle").textContent = "✓";
    }
  });
}

function setStep(step, dir = "left") {
  state.currentStep = step;
  renderStepButtons();

  [el.view1, el.view2, el.view3].forEach((view, idx) => {
    const isCurrent = idx + 1 === step;
    view.classList.toggle("hidden", !isCurrent);
    view.classList.remove("slide-in-left", "slide-in-right");
    if (isCurrent) view.classList.add(dir === "left" ? "slide-in-left" : "slide-in-right");
  });
}

function renderStep1() {
  const query = state.rowQuery.trim();
  const filteredRows = ROW_ORDER.filter((row) => !query || String(row).includes(query));
  renderMapRows(filteredRows);
}

function renderStep2() {
  const row = state.currentRow;
  if (!row || !MARKET_DATA[row]) return;
  el.sectionTitle.textContent = `Ряд ${row}`;
  el.sectionSub.textContent = `Карта > Ряд ${row}`;
  el.sectionsList.innerHTML = "";

  MARKET_DATA[row].forEach((sec, idx) => {
    const stats = sectionStats(row, sec);
    const color = stats.pctFree > 70 ? "var(--free)" : (stats.pctFree >= 40 ? "var(--reserved)" : "var(--busy)");
    const item = document.createElement("button");
    item.className = "section-item glass";
    item.style.borderLeftColor = color;
    item.style.animationDelay = `${idx * 50}ms`;
    item.innerHTML = `
      <div class="sec-letter">${sec}</div>
      <div>
        <div style="font-size:12px;color:rgba(255,255,255,0.6);">Секция ${sec}</div>
        <div class="sec-progress"><span style="width:${100 - stats.pctFree}%;"></span></div>
      </div>
      <div class="sec-free" style="color:${color};">${stats.free} своб.</div>
      <div style="color:rgba(255,255,255,0.35);">→</div>
    `;
    item.addEventListener("click", (e) => {
      rippleEffect(item, e);
      if (navigator.vibrate) navigator.vibrate(10);
      state.currentSection = sec;
      renderStep3();
      setStep(3, "left");
    });
    el.sectionsList.appendChild(item);
  });
}

function renderStep3(highlightNumber = null) {
  const row = state.currentRow;
  const sec = state.currentSection;
  if (!row || !sec || !state.market[row] || !state.market[row][sec]) return;
  const stats = sectionStats(row, sec);
  el.containerTitle.textContent = `Ряд ${row} · ${sec}`;
  el.containerSub.textContent = `${stats.free} свободно из ${stats.total}`;
  el.containerViewRoot.innerHTML = "";

  const list = state.market[row][sec];
  if (state.containerView === "visual") {
    renderVisualView(list, highlightNumber);
  } else if (state.containerView === "grid") {
    renderGridView(list, highlightNumber);
  } else {
    renderListView(list, highlightNumber);
  }

  renderHistory();
}

function filteredContainers(list) {
  return list.filter((c) => state.containerFilter === "all" || c.status === state.containerFilter);
}

function bindContainerInteractions(node, c) {
  let holdTimer = null;
  node.addEventListener("touchstart", () => {
    if (c.status !== "free") return;
    holdTimer = setTimeout(() => toggleFavorite(c.id), 500);
  }, { passive: true });
  node.addEventListener("touchend", () => clearTimeout(holdTimer));
  node.addEventListener("touchmove", () => clearTimeout(holdTimer));

  node.addEventListener("click", (e) => {
    rippleEffect(node, e);
    addToHistory(c.id);
    if (c.status === "free") {
      if (navigator.vibrate) navigator.vibrate(15);
      openApplySheet(c.id);
    } else if (c.status === "busy") {
      if (navigator.vibrate) navigator.vibrate([10, 50, 10]);
      openNotifySheet(c.id);
    } else {
      const ownPending = getContainerApplication(c.id);
      showToast(ownPending ? "Ваша заявка в ожидании. Скоро с вами свяжутся" : "Контейнер в брони");
    }
  });
}

function renderVisualView(list, highlightNumber = null) {
  const wrap = document.createElement("div");
  wrap.className = "containers-visual-wrap";
  const track = document.createElement("div");
  track.className = "containers-visual";

  filteredContainers(list).forEach((c, idx) => {
    const card = document.createElement("button");
    const pendingApplication = getContainerApplication(c.id);
    card.className = `container-visual ${c.status}`;
    card.style.animationDelay = `${idx * 20}ms`;
    card.innerHTML = `
      <div class="container-glow"></div>
      <div class="container-num">${c.num}</div>
      <div class="container-tag">${c.status === "free" ? "своб" : c.status === "busy" ? "занято" : "бронь"}</div>
      <div class="legs"></div>
    `;

    if (c.status !== "free") {
      const pattern = document.createElement("div");
      pattern.className = `container-pattern ${c.status}`;
      card.appendChild(pattern);
    }

    const actions = document.createElement("div");
    actions.className = "container-actions";

    if (c.status === "free") {
      const fav = document.createElement("button");
      fav.className = "tiny-btn";
      fav.textContent = state.favorites.has(c.id) ? "♥" : "♡";
      fav.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(c.id);
      });
      actions.appendChild(fav);
    }

    const share = document.createElement("button");
    share.className = "tiny-btn";
    share.textContent = "↗";
    share.addEventListener("click", (e) => {
      e.stopPropagation();
      shareContainer(c.id);
    });

    actions.appendChild(share);
    card.appendChild(actions);

    if (pendingApplication) {
      const appState = getApplicationState(pendingApplication.status);
      const badge = document.createElement("span");
      badge.className = "application-badge";
      badge.textContent = appState.short;
      card.appendChild(badge);
    }

    if (highlightNumber && Number(highlightNumber) === c.num) card.classList.add("highlight");
    bindContainerInteractions(card, c);
    track.appendChild(card);
  });

  wrap.appendChild(track);
  const platform = document.createElement("div");
  platform.className = "platform";
  el.containerViewRoot.append(wrap, platform);
}

function renderGridView(list, highlightNumber = null) {
  const grid = document.createElement("div");
  grid.className = "containers-grid";

  filteredContainers(list).forEach((c, idx) => {
    const cell = document.createElement("button");
    const pendingApplication = getContainerApplication(c.id);
    cell.className = `container-cell ${statusClass(c.status)} ${c.status}`;
    cell.dataset.id = c.id;
    cell.style.animationDelay = `${idx * 20}ms`;
    cell.innerHTML = `<span>${c.num}</span><span class="cell-status">${c.status === "free" ? "своб" : c.status === "busy" ? "занят" : "бронь"}</span>`;

    if (c.status === "free") {
      const favBtn = document.createElement("button");
      favBtn.className = "cell-fav glass";
      favBtn.textContent = state.favorites.has(c.id) ? "♥" : "♡";
      favBtn.style.color = state.favorites.has(c.id) ? "#f9a8d4" : "#fff";
      favBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavorite(c.id);
      });
      cell.append(favBtn);
    }

    const shareBtn = document.createElement("button");
    shareBtn.className = "cell-fav glass";
    shareBtn.style.right = c.status === "free" ? "22px" : "3px";
    shareBtn.textContent = "↗";
    shareBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      shareContainer(c.id);
    });
    cell.append(shareBtn);

    if (pendingApplication) {
      const appState = getApplicationState(pendingApplication.status);
      const pendingBadge = document.createElement("span");
      pendingBadge.className = "application-badge grid";
      pendingBadge.textContent = appState.short;
      cell.append(pendingBadge);
    }

    bindContainerInteractions(cell, c);
    if (highlightNumber && Number(highlightNumber) === c.num) cell.classList.add("highlight");
    grid.appendChild(cell);
  });

  el.containerViewRoot.appendChild(grid);
}

function renderListView(list, highlightNumber = null) {
  const box = document.createElement("div");
  box.className = "containers-list";

  filteredContainers(list).forEach((c) => {
    const pendingApplication = getContainerApplication(c.id);
    const item = document.createElement("article");
    item.className = `container-list-item glass ${c.status === "free" ? "" : c.status === "busy" ? "glass-busy" : "glass-reserved"}`;
    const statusDot = c.status === "free" ? "Свободен" : c.status === "busy" ? "Занят" : "Бронь";
    item.innerHTML = `
      <div class="list-row"><strong>Контейнер №${c.num}</strong><span>${statusDot}</span></div>
      <div style="font-size:12px;color:rgba(255,255,255,0.62);">Ряд ${state.currentRow} · Секция ${state.currentSection}</div>
      <div style="font-size:12px;">${ratingByPosition(c.num)}</div>
      <div class="list-actions">
        <div style="font-weight:700;">${c.status === "free" ? "60 000 ₽/мес" : statusText(c.status)}</div>
        <button class="tiny-btn" data-share="${c.id}">↗</button>
      </div>
    `;

    if (pendingApplication) {
      const appState = getApplicationState(pendingApplication.status);
      const wait = document.createElement("div");
      wait.className = "list-application-status";
      wait.textContent = `Статус заявки: ${appState.label.toLowerCase()}`;
      item.append(wait);
    }

    const mainBtn = document.createElement("button");
    mainBtn.className = `list-main-btn ${c.status === "free" ? "glass-blue" : "glass"}`;
    mainBtn.textContent = c.status === "free" ? "Выбрать" : c.status === "busy" ? "Уведомить когда освободится" : "Ожидает оплаты";
    if (c.status === "reserved") mainBtn.disabled = true;
    mainBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (c.status === "free") openApplySheet(c.id);
      if (c.status === "busy") openNotifySheet(c.id);
    });

    item.appendChild(mainBtn);
    item.querySelector("[data-share]").addEventListener("click", (e) => {
      e.stopPropagation();
      shareContainer(c.id);
    });
    item.addEventListener("click", () => addToHistory(c.id));
    if (highlightNumber && Number(highlightNumber) === c.num) item.classList.add("highlight");
    box.appendChild(item);
  });

  el.containerViewRoot.appendChild(box);
}

function renderHistory() {
  el.historyList.innerHTML = "";
  state.history.slice(0, 10).forEach((id) => {
    const chip = document.createElement("button");
    const c = findContainerById(id);
    if (!c) return;
    chip.className = "history-chip glass";
    chip.textContent = `[${id} ${c.status === "free" ? "своб" : c.status === "busy" ? "занят" : "бронь"}]`;
    chip.addEventListener("click", () => navigateToContainer(id, true));
    el.historyList.appendChild(chip);
  });
}

function openApplySheet(containerId) {
  state.selectedContainer = containerId;
  state.selectedMonths = 1;
  state.sheetMode = "mini";
  renderApplySheet();
  openSheet("apply");
}

function closeSheets() {
  el.applySheet.classList.remove("open", "full");
  el.favSheet.classList.remove("open");
  el.applicationsSheet.classList.remove("open");
  el.notifySheet.classList.remove("open");
  el.managerSheet.classList.remove("open");
  el.sheetBackdrop.classList.remove("open");
}

function openSheet(type) {
  el.sheetBackdrop.classList.add("open");
  if (type === "apply") el.applySheet.classList.add("open");
  if (type === "fav") el.favSheet.classList.add("open");
  if (type === "applications") el.applicationsSheet.classList.add("open");
  if (type === "notify") el.notifySheet.classList.add("open");
  if (type === "manager") el.managerSheet.classList.add("open");
}

function shareContainer(id) {
  const shareData = {
    title: `Контейнер ${id} · Рынок Лира`,
    text: "Свободный контейнер на рынке Лира",
    url: `${window.location.href.split("#")[0]}#${id}`
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(shareData.url);
    showToast("Ссылка скопирована");
  }
}

function openNotifySheet(id) {
  state.notifyContainer = id;
  el.notifyBody.innerHTML = `
    <h3 style="margin:0 0 8px;">Уведомить о свободном</h3>
    <div class="glass" style="border-radius:14px;padding:10px;font-size:13px;color:rgba(255,255,255,0.74);">Контейнер ${id}. Вы будете первым кто узнает, когда место освободится.</div>
    <form id="notifyForm" style="margin-top:10px;display:grid;gap:10px;">
      <div class="field"><label>Телефон *</label><input id="notifyPhone" type="tel" placeholder="+7 (___) ___-__-__"></div>
      <button class="submit-btn glass-blue" type="submit">Подписаться</button>
    </form>
  `;

  $("notifyPhone").addEventListener("input", phoneMask);
  $("notifyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (maskOnlyDigits($("notifyPhone").value).length < 11) {
      $("notifyPhone").parentElement.classList.add("shake");
      setTimeout(() => $("notifyPhone").parentElement.classList.remove("shake"), 260);
      return;
    }
    closeSheets();
    showToast("Подписка оформлена");
  });

  openSheet("notify");
}

function renderManagerSheet(answerText = "") {
  el.managerBody.innerHTML = `
    <h3 style="margin:0;">Менеджер Лира</h3>
    <div style="font-size:12px;color:#86efac;margin-top:3px;">Онлайн</div>
    <div class="chat-fast">
      <button class="glass" data-chat="price">Цены и условия</button>
      <button class="glass" data-chat="route">Как проехать</button>
      <button class="glass" data-chat="call">Заказать звонок</button>
      <button class="glass" data-chat="other">Другой вопрос</button>
    </div>
    <div class="chat-answer glass">${answerText || "Выберите быстрый вопрос, и я сразу подскажу детали."}</div>
    <button class="submit-btn glass-blue" id="managerCallBtn">Позвонить нам</button>
  `;

  const answers = {
    price: "Стоимость аренды 60 000 ₽/мес. Скидки: 3 месяца -5%, 6 месяцев -10%, 1 год -15%.",
    route: "Рынок Лира, Пятигорск. Есть удобный подъезд и парковка рядом с торговыми рядами.",
    call: "Оставьте заявку на контейнер, и менеджер свяжется с вами в течение 2 часов.",
    other: "Напишите ваш вопрос в комментарии к заявке. Ответим и подберем лучшее место."
  };

  el.managerBody.querySelectorAll("[data-chat]").forEach((btn) => {
    btn.addEventListener("click", () => renderManagerSheet(answers[btn.dataset.chat]));
  });

  $("managerCallBtn").addEventListener("click", () => {
    window.location.href = "tel:+70000000000";
  });
}

function priceByMonths(months) {
  const base = PRICE * months;
  const discount = DISCOUNTS[months] || 0;
  return {
    total: Math.round(base * (1 - discount / 100)),
    discount
  };
}

function renderApplySheet(contentType = "normal") {
  const c = findContainerById(state.selectedContainer);
  if (!c) return;
  const row = getRowSectionById(c.id).row;
  const sec = getRowSectionById(c.id).section;

  if (contentType === "success") {
    const app = state.lastApplication;
    if (!app) return;
    const appState = getApplicationState(app.status);
    el.applyBody.innerHTML = `
      <div class="success">
        <div class="success-check">✓</div>
        <h3 style="margin:0;font-size:24px;">Заявка принята!</h3>
        <div class="success-id glass-blue">Номер заявки: ${app.id}</div>
        <p style="color:rgba(255,255,255,0.65);margin:8px 0;">Ожидайте, с вами скоро свяжутся.<br>Статус: ожидает звонка менеджера</p>
        <div class="application-pill ${appState.className}" style="margin: 0 auto;">${appState.label}</div>
        <button class="submit-btn glass-blue" id="backFromSuccess">Вернуться к карте</button>
      </div>
    `;
    $("backFromSuccess").addEventListener("click", () => {
      closeSheets();
    });
    return;
  }

  const price = priceByMonths(state.selectedMonths);
  el.applyBody.innerHTML = `
    <div>
      <h3 style="margin:0 0 6px;">Контейнер ${c.id}</h3>
      <div class="glass-free" style="display:inline-flex;padding:6px 10px;border-radius:999px;font-size:12px;">Свободен</div>
      <div style="margin-top:8px;color:rgba(255,255,255,0.72);font-size:13px;">Ряд ${row} · Секция ${sec} · №${c.num}</div>
      <div style="margin-top:12px;font-size:12px;color:rgba(255,255,255,0.6);">Калькулятор стоимости</div>
      <div class="duration-grid" id="durationGrid">
        <button class="duration-btn glass ${state.selectedMonths === 1 ? "active" : ""}" data-month="1">1 мес</button>
        <button class="duration-btn glass ${state.selectedMonths === 3 ? "active" : ""}" data-month="3">3 мес</button>
        <button class="duration-btn glass ${state.selectedMonths === 6 ? "active" : ""}" data-month="6">6 мес</button>
        <button class="duration-btn glass ${state.selectedMonths === 12 ? "active" : ""}" data-month="12">1 год</button>
      </div>
      <div class="price-total">Итого: ${price.total.toLocaleString("ru-RU")} ₽</div>
      <div class="discount-label">${price.discount ? `скидка ${price.discount}%` : "без скидки"}</div>
      <button class="submit-btn glass-blue" id="expandFormBtn">Оформить заявку</button>
    </div>
  `;

  document.querySelectorAll("#durationGrid .duration-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedMonths = Number(btn.dataset.month);
      renderApplySheet();
    });
  });

  $("expandFormBtn").addEventListener("click", () => {
    state.sheetMode = "full";
    el.applySheet.classList.add("full");
    renderApplyForm(c.id);
  });
}

function renderApplyForm(containerId) {
  const c = findContainerById(containerId);
  if (!c) return;

  el.applyBody.innerHTML = `
    <h3 style="margin:0 0 8px;">Заявка на ${containerId}</h3>
    <div class="glass" style="border-radius:14px;padding:10px;font-size:13px;color:rgba(255,255,255,0.75);">60 000 ₽ / месяц. После отправки контейнер перейдет в статус брони.</div>
    <form id="applyForm" novalidate>
      <div class="field"><label>Имя *</label><input id="fName" type="text" autocomplete="name"><div class="error" id="eName"></div></div>
      <div class="field"><label>Телефон *</label><input id="fPhone" type="tel" placeholder="+7 (___) ___-__-__"><div class="error" id="ePhone"></div></div>
      <div class="field"><label>Email</label><input id="fEmail" type="email" autocomplete="email"><div class="error" id="eEmail"></div></div>
      <div class="field"><label>Дата начала</label><input id="fDate" type="date"><div class="error" id="eDate"></div></div>
      <div class="field"><label>Комментарий</label><textarea id="fComment" rows="3"></textarea></div>
      <button class="submit-btn glass-blue" type="submit">Отправить заявку</button>
    </form>
  `;

  const phone = $("fPhone");
  phone.addEventListener("input", phoneMask);

  $("applyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправка...";

    try {
      const data = getRowSectionById(containerId);
      const target = state.market[data.row][data.section].find((x) => x.id === containerId);

      await createPendingApplication(containerId, {
        phone: maskOnlyDigits($("fPhone").value),
        name: $("fName").value.trim(),
        email: $("fEmail").value.trim(),
        startDate: $("fDate").value,
        comment: $("fComment").value.trim()
      });

      if (target && target.status === "free") target.status = "reserved";

      saveState();
      updateHeaderCounters();
      updateApplicationsCount();
      renderApplicationStatusPanel();
      if (el.applicationsSheet.classList.contains("open")) renderApplicationsSheet();
      renderStep3();
      renderStep2();
      renderStep1();
      renderApplySheet("success");
      showToast("Заявка отправлена");
    } catch (error) {
      console.error(error);
      showToast("Не удалось отправить заявку. Попробуйте снова.");
      submitBtn.disabled = false;
      submitBtn.textContent = "Отправить заявку";
    }
  });
}

function validateForm() {
  let ok = true;
  const name = $("fName");
  const phone = $("fPhone");
  const email = $("fEmail");
  const errors = { eName: "", ePhone: "", eEmail: "" };

  if (!name.value.trim()) {
    errors.eName = "Введите имя";
    ok = false;
  }

  if (maskOnlyDigits(phone.value).length < 11) {
    errors.ePhone = "Введите корректный телефон";
    ok = false;
  }

  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.eEmail = "Некорректный email";
    ok = false;
  }

  Object.entries(errors).forEach(([id, text]) => {
    const node = $(id);
    node.textContent = text;
    if (text) node.parentElement.classList.add("shake");
    setTimeout(() => node.parentElement.classList.remove("shake"), 260);
  });

  return ok;
}

function phoneMask(e) {
  const input = e.target;
  const raw = maskOnlyDigits(input.value).replace(/^8/, "7");
  let d = raw.startsWith("7") ? raw.slice(1) : raw;
  d = d.slice(0, 10);
  let v = "+7";
  if (d.length > 0) v += ` (${d.slice(0,3)}`;
  if (d.length >= 4) v += `) ${d.slice(3,6)}`;
  if (d.length >= 7) v += `-${d.slice(6,8)}`;
  if (d.length >= 9) v += `-${d.slice(8,10)}`;
  input.value = v;
}

function maskOnlyDigits(v) {
  return (v || "").replace(/\D/g, "");
}

function toggleFavorite(id, silent = false) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
    if (!silent) showToast(`Добавлено в избранное: ${id}`);
  }
  saveState();
  updateFavoriteCount();
  if (state.currentStep === 3) renderStep3();
  renderFavoritesSheet();
}

function updateFavoriteCount() {
  el.favCount.textContent = state.favorites.size;
}

function renderFavoritesSheet() {
  if (!state.favorites.size) {
    el.favBody.innerHTML = `<h3 style="margin:0 0 8px;">Избранное</h3><p style="color:rgba(255,255,255,0.6);">Список пуст</p>`;
    return;
  }

  const listHtml = [...state.favorites].map((id) => {
    const c = findContainerById(id);
    if (!c) return "";
    const status = c.status === "free" ? "Свободен" : c.status === "busy" ? "Занят" : "Бронь";
    return `
      <div class="fav-item glass">
        <div>
          <div style="font-weight:700;">${id}</div>
          <div style="font-size:12px;color:rgba(255,255,255,0.6);">${status} · 60 000 ₽/мес</div>
        </div>
        <button class="fav-remove glass" data-remove="${id}">×</button>
      </div>
    `;
  }).join("");

  el.favBody.innerHTML = `
    <h3 style="margin:0 0 10px;">Избранное</h3>
    <div class="fav-list">${listHtml}</div>
    <button class="submit-btn glass-blue" id="applyAllFav">Подать заявку на все</button>
  `;

  el.favBody.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.favorites.delete(btn.dataset.remove);
      saveState();
      updateFavoriteCount();
      renderFavoritesSheet();
      if (state.currentStep === 3) renderStep3();
    });
  });

  $("applyAllFav").addEventListener("click", () => {
    showToast("Заявки по избранным приняты");
  });
}

function parseQuery(value) {
  const q = (value || "").toUpperCase().replace(/\s+/g, "");
  const m = q.match(/^(\d{1,2})([А-ЯA-Z]?)(?:-(\d{1,2}))?$/);
  if (!m) return null;

  const section = normalizeSectionLetter(m[2]);
  return {
    row: m[1],
    section: section || null,
    num: m[3] ? Number(m[3]) : null
  };
}

function searchContainer(query) {
  const parsed = parseQuery(query);
  el.searchResults.innerHTML = "";
  if (!parsed) return;
  if (!MARKET_DATA[parsed.row]) return;
  const rowSections = MARKET_DATA[parsed.row];
  const defaultSection = rowSections[0];

  if (!parsed.section && !parsed.num) {
    addSearchResult(`Открыть ряд ${parsed.row}`, () => {
      state.currentRow = parsed.row;
      if (rowSections.length === 1) {
        state.currentSection = defaultSection;
        renderStep3();
        setStep(3, "left");
      } else {
        renderStep2();
        setStep(2, "left");
      }
      closeSearch();
    });
    return;
  }

  const targetSection = parsed.section || (rowSections.length === 1 ? defaultSection : null);
  if (!targetSection) return;
  if (!rowSections.includes(targetSection)) return;

  state.currentRow = parsed.row;
  state.currentSection = targetSection;

  if (!parsed.num) {
    addSearchResult(`Ряд ${parsed.row}, секция ${targetSection}`, () => {
      if (rowSections.length === 1) {
        renderStep3();
        setStep(3, "left");
      } else {
        renderStep2();
        setStep(2, "left");
      }
      closeSearch();
    });
    return;
  }

  const rowLimit = ROW_META[parsed.row]?.containers || 46;
  if (parsed.num < 1 || parsed.num > rowLimit) return;
  addSearchResult(`Контейнер ${parsed.row}${targetSection}-${parsed.num}`, () => {
    renderStep3(parsed.num);
    setStep(3, "left");
    closeSearch();
  });
}

function addSearchResult(text, onClick) {
  const btn = document.createElement("button");
  btn.className = "search-result glass";
  btn.textContent = text;
  btn.addEventListener("click", onClick);
  el.searchResults.appendChild(btn);
}

function closeSearch() {
  el.searchOverlay.classList.remove("open");
}

function findContainerById(id) {
  const parsed = id.match(/^(\d{1,2})([А-ЯA-Z])-([0-9]{1,2})$/);
  if (!parsed) return null;
  const row = parsed[1];
  const section = normalizeSectionLetter(parsed[2]);
  const num = Number(parsed[3]);
  if (!state.market[row] || !state.market[row][section]) return null;
  return state.market[row][section].find((c) => c.num === num) || null;
}

function getRowSectionById(id) {
  const m = id.match(/^(\d{1,2})([А-ЯA-Z])-([0-9]{1,2})$/);
  if (!m) return null;
  return { row: m[1], section: normalizeSectionLetter(m[2]), num: Number(m[3]) };
}

function addToHistory(id) {
  state.history = [id, ...state.history.filter((x) => x !== id)].slice(0, 10);
  saveState();
  renderHistory();
}

function navigateToContainer(id, focus = false) {
  const data = getRowSectionById(id);
  if (!data) return;
  state.currentRow = data.row;
  state.currentSection = data.section;
  renderStep2();
  renderStep3(focus ? data.num : null);
  setStep(3, "left");
}

function simulateActivity() {
  const rows = Object.keys(state.market);
  const row = rows[Math.floor(Math.random() * rows.length)];
  const secs = Object.keys(state.market[row]);
  const sec = secs[Math.floor(Math.random() * secs.length)];
  const arr = state.market[row][sec];
  const target = arr[Math.floor(Math.random() * arr.length)];

  target.status = target.status === "free" ? "busy" : "free";
  saveState();
  updateHeaderCounters();
  if (state.currentStep === 1) renderStep1();
  if (state.currentStep === 2) renderStep2();
  if (state.currentStep === 3) renderStep3();
}

function showToast(text) {
  const toast = document.createElement("div");
  toast.className = "toast glass";
  toast.textContent = text;
  el.toasts.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function rippleEffect(target, e) {
  const rect = target.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  const size = Math.max(rect.width, rect.height);
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left - size / 2;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top - size / 2;
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  target.appendChild(ripple);
  setTimeout(() => ripple.remove(), 500);
}

function goBack() {
  if (state.currentStep === 3) return setStep(2, "right");
  if (state.currentStep === 2) return setStep(1, "right");
}

function bindBottomSheetDrag() {
  let startY = 0;
  let dragged = false;

  el.sheetHandle.addEventListener("touchstart", (e) => {
    startY = e.touches[0].clientY;
    dragged = true;
  }, { passive: true });

  el.sheetHandle.addEventListener("touchmove", (e) => {
    if (!dragged) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 60) {
      closeSheets();
      dragged = false;
      return;
    }
    if (dy < -40) el.applySheet.classList.add("full");
  }, { passive: true });

  el.sheetHandle.addEventListener("touchend", () => {
    dragged = false;
  });
}

function initSwipeBack() {
  let startX = 0;
  let startY = 0;

  document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (Math.abs(dy) > 28) return;
    if (dx > 18) {
      el.swipeIndicator.style.opacity = "1";
      el.swipeIndicator.style.transform = `translateY(-50%) translateX(${Math.min(dx / 4, 20)}px)`;
    }
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    el.swipeIndicator.style.opacity = "0";
    el.swipeIndicator.style.transform = "translateY(-50%)";
    if (dx > 60) goBack();
  }, { passive: true });
}

function bindEvents() {
  el.goMap.addEventListener("click", () => {
    document.getElementById("marketPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  if (el.rowSearchInput) {
    el.rowSearchInput.addEventListener("input", (e) => {
      state.rowQuery = e.target.value.replace(/\D/g, "");
      renderStep1();
    });
  }

  el.backToRows.addEventListener("click", () => setStep(1, "right"));
  el.backToSections.addEventListener("click", () => setStep(2, "right"));

  [el.stepBtn1, el.stepBtn2, el.stepBtn3].forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const target = idx + 1;
      if (target < state.currentStep) setStep(target, "right");
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.containerFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((n) => n.classList.remove("active", "glass-blue"));
      btn.classList.add("active", "glass-blue");
      renderStep3();
    });
  });

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.containerView = btn.dataset.view;
      document.querySelectorAll("[data-view]").forEach((n) => {
        n.classList.remove("active", "glass-blue");
        n.classList.add("glass");
      });
      btn.classList.add("active", "glass-blue");
      btn.classList.remove("glass");
      if (state.currentStep === 3) renderStep3();
    });
  });

  el.searchOpen.addEventListener("click", () => {
    el.searchOverlay.classList.add("open");
    setTimeout(() => el.searchInput.focus(), 80);
  });

  el.searchClose.addEventListener("click", closeSearch);
  el.searchOverlay.addEventListener("click", (e) => {
    if (e.target === el.searchOverlay) closeSearch();
  });
  el.searchInput.addEventListener("input", (e) => searchContainer(e.target.value));

  el.favOpen.addEventListener("click", () => {
    renderFavoritesSheet();
    openSheet("fav");
  });

  el.applicationsOpen.addEventListener("click", () => {
    renderApplicationsSheet();
    openSheet("applications");
  });

  el.managerBtn.addEventListener("click", () => {
    renderManagerSheet();
    openSheet("manager");
  });

  el.sheetBackdrop.addEventListener("click", closeSheets);

  window.addEventListener("scroll", () => {
    el.floatingCall.classList.toggle("show", window.scrollY > 300);
    el.managerBtn.classList.toggle("show", window.scrollY > 300);
  });

  el.floatingCall.addEventListener("click", () => {
    window.location.href = "tel:+70000000000";
  });
}

async function init() {
  loadState();
  await initSupabase();
  updateHeaderCounters(true);
  updateApplicationsCount();
  renderApplicationStatusPanel();
  renderStep1();
  renderStepButtons();
  renderHistory();
  updateFavoriteCount();
  bindEvents();
  bindBottomSheetDrag();
  initSwipeBack();
  setInterval(() => updateHeaderCounters(), 30000);
  setInterval(simulateActivity, 45000);
  if (state.supabase) {
    setInterval(() => {
      syncApplicationsFromSupabase({ silent: true });
    }, SUPABASE_SYNC_INTERVAL_MS);
  }
}

init();