const $ = (id) => document.getElementById(id);
const fmtSom = (n) =>
  `${Number(n).toLocaleString("ru-RU").replace(/,/g, " ")} so‘m`;
const svgWrap = (inner, color = "currentColor") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.9">${inner}</svg>`;

const GAMES = [
  {
    id: "draw",
    genre: "Ijod",
    title: "Chizish Studiyasi",
    players: "1 ijodkor",
    desc: "Ranglar, qalinlik, orqaga qaytarish va PNG yuklab olishli chizish maydoni.",
    img: "images/game_cover_drawing_studio_1795618235431.jpg",
    icon: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>',
  },
  {
    id: "memory",
    genre: "Boshqotirma",
    title: "Xotira Matritsasi",
    players: "1 o‘yinchi",
    desc: "16 ta yopiq karta ichidan 8 juft SVG belgilarni eng kam urinishda toping.",
    img: "images/game_cover_memory_cards_1795617219603.jpg",
    icon: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  },
  {
    id: "rps",
    genre: "Duel",
    title: "Tosh – Qaychi – Qog‘oz",
    players: "Botga qarshi",
    desc: "Tosh, Qaychi yoki Qog‘ozni tanlab tezkor duelda botni yengib chiqing.",
    img: "images/game_cover_rps_tokens_1795618235549.jpg",
    icon: '<circle cx="8" cy="18" r="2.5"/><circle cx="16" cy="18" r="2.5"/><path d="M9.5 16L18 4M14.5 16L6 4"/>',
  },
  {
    id: "xo",
    genre: "Strategiya",
    title: "Taktik X–O Bot",
    players: "Botga qarshi",
    desc: "Aqlli algoritmli botga qarshi 3×3 taxtada tezkor mantiqiy bellashuv.",
    img: "images/game_cover_strategy_board_1795617220762.jpg",
    icon: '<path d="M6 6l5 5M11 6l-5 5"/><circle cx="16.5" cy="16.5" r="3"/>',
  },
];

const SHOP = [
  {
    id: "shop-brush-pack",
    cat: "Skinlar",
    title: "Oltin Qalam va Palitra",
    meta: "Chizish · Pro Palitra",
    price: 45000,
    desc: "Chizish studiyasida qo‘shimcha zarhal ranglar va nozik mo‘yqalam uchini ochadi.",
    icon: svgWrap(
      '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>',
      "#F4B41A",
    ),
  },
  {
    id: "shop-card-deck",
    cat: "Skinlar",
    title: "Geometrik Karta Kolleksiyasi",
    meta: "Xotira · Taxta",
    price: 38000,
    desc: "Kartalarning orqa tomonini zarhal baxmal uslubiga almashtiradi.",
    icon: svgWrap(
      '<rect x="4" y="3" width="12" height="16" rx="2"/><path d="M8 21h10a2 2 0 0 0 2-2V7"/>',
      "#FF5A26",
    ),
  },
  {
    id: "shop-synth-sfx",
    cat: "Ovoz",
    title: "8-Bit Retro Ovoz Paketi",
    meta: "Barcha o‘yinlar · Audio",
    price: 29000,
    desc: "Harakat va g‘alaba uchun qo‘shimcha sintezator ohanglarini yoqadi.",
    icon: svgWrap(
      '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
      "#F4B41A",
    ),
  },
  {
    id: "shop-league-pass",
    cat: "Turnirlar",
    title: "Haftalik Liga Chiptasi",
    meta: "Rekordlar · Musobaqa",
    price: 65000,
    desc: "Haftalik duel va mantiqiy chempionat jamg‘armasiga kirish huquqi.",
    icon: svgWrap(
      '<path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M12 14v5M8 20h8"/>',
      "#FF5A26",
    ),
  },
  {
    id: "shop-coin-pack",
    cat: "Turnirlar",
    title: "500 Marra Tangasi",
    meta: "Balans · To‘ldirish",
    price: 35000,
    desc: "Do‘kon xaridlari uchun zudlik bilan 500 ta bonus tanga qo‘shadi.",
    icon: svgWrap(
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10h6"/>',
      "#F4B41A",
    ),
  },
  {
    id: "shop-pro-bundle",
    cat: "Ovoz",
    title: "To‘liq Marra Pro To‘plami",
    meta: "Skinlar + Ovoz + Liga",
    price: 115000,
    desc: "Barcha skinlar, audio to‘plam va 1 oylik liga chiptasi jamlanmasi.",
    icon: svgWrap(
      '<polygon points="12,3 20,8 20,16 12,21 4,16 4,8"/><circle cx="12" cy="12" r="3"/>',
      "#FF5A26",
    ),
  },
];

const MEM_ICONS = [
  ['<polygon points="12,2 21,9 12,22 3,9"/>', "#F4B41A"],
  ['<path d="M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z"/>', "#FF5A26"],
  ['<polygon points="13,2 4,14 11,14 10,22 20,10 13,10"/>', "#60A5FA"],
  [
    '<circle cx="12" cy="12" r="9"/><polygon points="15,9 11,15 9,13 13,7"/>',
    "#34D399",
  ],
  [
    '<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/>',
    "#F4B41A",
  ],
  [
    '<path d="M12 3c3.5 4 5.5 7 5.5 10.5a5.5 5.5 0 1 1-11 0C6.5 10 8.5 7 12 3z"/>',
    "#FF5A26",
  ],
  [
    '<path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M12 14v5M8 20h8"/>',
    "#60A5FA",
  ],
  [
    '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="3"/>',
    "#34D399",
  ],
].map(([p, c]) => svgWrap(p, c));
const MEM_BACK = svgWrap(
  '<polygon points="12,3 20,8 20,16 12,21 4,16 4,8"/><circle cx="12" cy="12" r="2"/>',
  "rgba(247,248,246,0.28)",
);
const RPS_DATA = {
  rock: {
    label: "Tosh",
    beats: "scissors",
    svg: svgWrap(
      '<polygon points="7,4 17,4 21,11 16,20 7,19 3,11"/>',
      "#94A3B8",
    ),
  },
  scissors: {
    label: "Qaychi",
    beats: "paper",
    svg: svgWrap(
      '<circle cx="7" cy="18" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.5 16L18 4M15.5 16L6 4"/>',
      "#FF5A26",
    ),
  },
  paper: {
    label: "Qog‘oz",
    beats: "rock",
    svg: svgWrap(
      '<path d="M6 3h9l4 4v14H6V3z"/><path d="M15 3v4h4M9 12h6M9 16h6"/>',
      "#F4B41A",
    ),
  },
};

const STORE_KEY = "marra_arcade_save_v2";
const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "null");
  } catch {
    return null;
  }
})();
const app = {
  activeGame: "draw",
  soundOn: true,
  coins: saved?.coins ?? 120,
  gamesPlayed: saved?.gamesPlayed ?? 0,
  records: {
    drawings: saved?.records?.drawings ?? 0,
    memoryMoves: saved?.records?.memoryMoves ?? null,
    rpsWins: saved?.records?.rpsWins ?? 0,
    xoWins: saved?.records?.xoWins ?? 0,
  },
  catFilter: "Barchasi",
  catSearch: "",
  shopFilter: "Barchasi",
  promo: "",
  useCoins: false,
  cart: [
    {
      id: SHOP[0].id,
      title: SHOP[0].title,
      price: SHOP[0].price,
      qty: 1,
      icon: SHOP[0].icon,
    },
  ],
};

let audioCtx = null;
function beep(freq, dur, type = "sine", vol = 0.07) {
  if (!app.soundOn) return;
  try {
    audioCtx =
      audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, audioCtx.currentTime);
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + dur);
  } catch {
    return;
  }
}
function toast(msg) {
  const el = $("toastMsg");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add("hidden"), 2500);
}
function syncHUD() {
  $("heroCoinsVal").textContent = `${app.coins} tanga`;
  $("arenaCoinsLabel").textContent = `${app.coins} tanga`;
  $("heroGamesVal").textContent = `${app.gamesPlayed} ta o‘yin`;
  $("memBest").textContent = app.records.memoryMoves
    ? `${app.records.memoryMoves} har.`
    : "—";
  $("rpsWins").textContent = String(app.records.rpsWins);
  $("xoWins").textContent = String(app.records.xoWins);
  try {
    localStorage.setItem(
      STORE_KEY,
      JSON.stringify({
        coins: app.coins,
        gamesPlayed: app.gamesPlayed,
        records: app.records,
      }),
    );
  } catch {
    return;
  }
  renderCatalog();
  renderLeaderboard();
}
function addCoins(n, label) {
  app.coins += n;
  app.gamesPlayed += 1;
  syncHUD();
  toast(`${label}: +${n} tanga`);
}

function runLoader() {
  const loader = $("loader");
  loader.classList.remove("is-done");
  document.body.style.overflow = "hidden";
  let p = 0,
    done = false;
  const finish = () => {
    if (done) return;
    done = true;
    $("loaderBar").style.width = "100%";
    $("loaderPct").textContent = "100%";
    setTimeout(() => {
      loader.classList.add("is-done");
      document.body.style.overflow = "";
    }, 160);
  };
  $("skipLoaderBtn").onclick = finish;
  const t = setInterval(() => {
    if (done) return clearInterval(t);
    p = Math.min(100, p + Math.floor(Math.random() * 18 + 12));
    $("loaderBar").style.width = `${p}%`;
    $("loaderPct").textContent = `${p}%`;
    if (p > 45)
      $("loaderStage").textContent =
        "Chizish studiyasi va o‘yinlar ishga tushmoqda...";
    if (p >= 100) {
      clearInterval(t);
      finish();
    }
  }, 80);
}
function switchGame(id) {
  app.activeGame = id;
  $("arenaGameTabs").innerHTML = GAMES.map(
    (g, i) =>
      `<button type="button" class="game-tab-btn ${id === g.id ? "active" : ""}" data-g="${g.id}">${svgWrap(g.icon)}<span>0${i + 1}. ${g.title}</span></button>`,
  ).join("");
  $("arenaGameTabs")
    .querySelectorAll("[data-g]")
    .forEach((b) => {
      b.onclick = () => switchGame(b.dataset.g);
    });
  ["Draw", "Memory", "Rps", "Xo"].forEach((k) =>
    $(`panel${k}`)?.classList.toggle("hidden", k.toLowerCase() !== id),
  );
}

const dr = {
  color: "#FF5A26",
  size: 6,
  tool: "pen",
  bg: "#0B1613",
  painting: false,
  history: [],
};
const COLORS = [
  "#FF5A26",
  "#F4B41A",
  "#F7F8F6",
  "#38BDF8",
  "#22C55E",
  "#A855F7",
];
function fillCanvasBg() {
  const cv = $("drawCanvas"),
    ctx = cv.getContext("2d");
  ctx.fillStyle = dr.bg;
  ctx.fillRect(0, 0, cv.width, cv.height);
  dr.history = [ctx.getImageData(0, 0, cv.width, cv.height)];
}
function initDrawApp() {
  const cv = $("drawCanvas"),
    ctx = cv.getContext("2d");
  fillCanvasBg();
  $("drawSwatches").innerHTML = COLORS.map(
    (c) =>
      `<button type="button" class="swatch-btn ${c === dr.color ? "active" : ""}" style="background:${c};" data-clr="${c}" aria-label="Rang ${c}"></button>`,
  ).join("");
  $("drawSwatches")
    .querySelectorAll("[data-clr]")
    .forEach((b) => {
      b.onclick = () => {
        dr.color = b.dataset.clr;
        dr.tool = "pen";
        document
          .querySelectorAll("[data-dtool]")
          .forEach((x) =>
            x.classList.toggle("active", x.dataset.dtool === "pen"),
          );
        $("drawSwatches")
          .querySelectorAll("[data-clr]")
          .forEach((x) => x.classList.toggle("active", x === b));
      };
    });
  const getPt = (e) => {
    const r = cv.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * cv.width,
      y: ((e.clientY - r.top) / r.height) * cv.height,
    };
  };
  cv.addEventListener("pointerdown", (e) => {
    dr.painting = true;
    cv.setPointerCapture(e.pointerId);
    const p = getPt(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = dr.size;
    ctx.strokeStyle = dr.tool === "eraser" ? dr.bg : dr.color;
    ctx.lineTo(p.x + 0.1, p.y + 0.1);
    ctx.stroke();
  });
  cv.addEventListener("pointermove", (e) => {
    if (!dr.painting) return;
    const p = getPt(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });
  const stopDraw = () => {
    if (!dr.painting) return;
    dr.painting = false;
    dr.history.push(ctx.getImageData(0, 0, cv.width, cv.height));
    if (dr.history.length > 25) dr.history.shift();
  };
  cv.addEventListener("pointerup", stopDraw);
  cv.addEventListener("pointercancel", stopDraw);
  $("brushSizeRange").oninput = (e) => {
    dr.size = Number(e.target.value);
    $("brushSizeVal").textContent = `${dr.size} px`;
  };
  document.querySelectorAll("[data-dtool]").forEach((b) => {
    b.onclick = () => {
      dr.tool = b.dataset.dtool;
      document
        .querySelectorAll("[data-dtool]")
        .forEach((x) => x.classList.toggle("active", x === b));
    };
  });
  $("drawClearBtn").onclick = () => {
    fillCanvasBg();
    beep(240, 0.08);
  };
  $("drawBgBtn").onclick = () => {
    dr.bg = dr.bg === "#0B1613" ? "#F8FAFC" : "#0B1613";
    $("drawBgBtn").querySelector("span").textContent =
      dr.bg === "#0B1613" ? "Fon: To‘q" : "Fon: Oq";
    fillCanvasBg();
  };
  $("drawSaveBtn").onclick = () => {
    const a = document.createElement("a");
    a.download = `marra-rasm-${Date.now()}.png`;
    a.href = cv.toDataURL("image/png");
    a.click();
    app.records.drawings += 1;
    beep(720, 0.14, "triangle");
    addCoins(15, "Rasm saqlandi");
  };
}

const mem = {
  cards: [],
  open: [],
  lock: false,
  moves: 0,
  pairs: 0,
  sec: 0,
  t: null,
};
function startMemory() {
  clearInterval(mem.t);
  const deck = [
    ...MEM_ICONS.map((svg, id) => ({ id, svg })),
    ...MEM_ICONS.map((svg, id) => ({ id, svg })),
  ].sort(() => Math.random() - 0.5);
  Object.assign(mem, {
    cards: deck.map((c, idx) => ({ ...c, idx, ok: false })),
    open: [],
    lock: false,
    moves: 0,
    pairs: 0,
    sec: 0,
    t: null,
  });
  $("memMoves").textContent = "0";
  $("memPairs").textContent = "0 / 8";
  $("memTime").textContent = "0 s";
  $("memoryWinBanner").classList.add("hidden");
  renderMem();
}
function renderMem() {
  $("memoryGrid").innerHTML = mem.cards
    .map((c) => {
      const up = c.ok || mem.open.includes(c.idx);
      return `<button type="button" class="mem-tile ${up ? "is-open" : ""} ${c.ok ? "is-matched" : ""}" data-t="${c.idx}">${up ? c.svg : MEM_BACK}</button>`;
    })
    .join("");
  $("memoryGrid")
    .querySelectorAll("[data-t]")
    .forEach((b) => {
      b.onclick = () => clickMem(Number(b.dataset.t));
    });
}
function clickMem(i) {
  const c = mem.cards[i];
  if (mem.lock || c.ok || mem.open.includes(i)) return;
  if (!mem.t)
    mem.t = setInterval(() => {
      mem.sec += 1;
      $("memTime").textContent = `${mem.sec} s`;
    }, 1000);
  beep(420, 0.05);
  mem.open.push(i);
  renderMem();
  if (mem.open.length === 2) {
    mem.moves += 1;
    $("memMoves").textContent = String(mem.moves);
    const [a, b] = mem.open;
    if (mem.cards[a].id === mem.cards[b].id) {
      mem.cards[a].ok = mem.cards[b].ok = true;
      mem.open = [];
      mem.pairs += 1;
      $("memPairs").textContent = `${mem.pairs} / 8`;
      beep(680, 0.1, "triangle");
      renderMem();
      if (mem.pairs === 8) {
        clearInterval(mem.t);
        mem.t = null;
        if (!app.records.memoryMoves || mem.moves < app.records.memoryMoves)
          app.records.memoryMoves = mem.moves;
        addCoins(40, "Xotira Matritsasi");
        $("memoryWinBanner").classList.remove("hidden");
        $("memoryWinInfo").textContent =
          `${mem.moves} urinish · ${mem.sec} soniya`;
      }
    } else {
      mem.lock = true;
      setTimeout(() => {
        mem.open = [];
        mem.lock = false;
        renderMem();
      }, 600);
    }
  }
}

const rps = { losses: 0, draws: 0, streak: 0, busy: false };
function initRps() {
  const keys = ["rock", "scissors", "paper"];
  $("rpsControls").innerHTML = keys
    .map(
      (k) =>
        `<button type="button" class="rps-choice-btn" data-rps="${k}">${RPS_DATA[k].svg}<span>${RPS_DATA[k].label}</span></button>`,
    )
    .join("");
  $("rpsControls")
    .querySelectorAll("[data-rps]")
    .forEach((b) => {
      b.onclick = () => playRps(b.dataset.rps);
    });
  $("rpsResetBtn").onclick = () => {
    rps.losses = rps.draws = rps.streak = 0;
    $("rpsLosses").textContent = "0";
    $("rpsDraws").textContent = "0";
    $("rpsStreak").textContent = "0";
    $("rpsPlayerBox").innerHTML = "?";
    $("rpsBotBox").innerHTML = "?";
    $("rpsVerdict").textContent = "Yangi duelga tayyor";
  };
}
function playRps(pick) {
  if (rps.busy) return;
  rps.busy = true;
  const keys = ["rock", "scissors", "paper"],
    bot = keys[Math.floor(Math.random() * 3)];
  $("rpsPlayerBox").innerHTML = RPS_DATA[pick].svg;
  $("rpsBotBox").innerHTML = "...";
  $("rpsVerdict").textContent = "Duel natijasi aniqlanmoqda...";
  beep(460, 0.06);
  setTimeout(() => {
    $("rpsBotBox").innerHTML = RPS_DATA[bot].svg;
    if (pick === bot) {
      rps.draws += 1;
      rps.streak = 0;
      $("rpsVerdict").textContent =
        `Durang! Ikkalangiz ham ${RPS_DATA[pick].label} tanladingiz`;
      addCoins(5, "Durang");
    } else if (RPS_DATA[pick].beats === bot) {
      app.records.rpsWins += 1;
      rps.streak += 1;
      $("rpsVerdict").textContent =
        `Siz yutdingiz! ${RPS_DATA[pick].label} ${RPS_DATA[bot].label}ni yengdi`;
      beep(760, 0.14, "triangle");
      addCoins(20, "Duel g‘alabasi");
    } else {
      rps.losses += 1;
      rps.streak = 0;
      app.gamesPlayed += 1;
      syncHUD();
      $("rpsVerdict").textContent =
        `Bot yutdi: ${RPS_DATA[bot].label} ustun keldi`;
      beep(200, 0.18, "sawtooth");
    }
    $("rpsLosses").textContent = String(rps.losses);
    $("rpsDraws").textContent = String(rps.draws);
    $("rpsStreak").textContent = String(rps.streak);
    rps.busy = false;
  }, 340);
}

const xo = { b: Array(9).fill(null), lock: false, d: 0, l: 0, win: [] };
const WINS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
const xoCheck = (b) => {
  for (const ln of WINS)
    if (b[ln[0]] && b[ln[0]] === b[ln[1]] && b[ln[0]] === b[ln[2]])
      return { w: b[ln[0]], ln };
  return b.every(Boolean) ? { w: "D", ln: [] } : null;
};
function renderXo() {
  const xSvg =
    '<svg viewBox="0 0 48 48" fill="none" stroke="#FF5A26" stroke-width="5" stroke-linecap="round"><path d="M12 12l24 24M36 12L12 36"/></svg>';
  const oSvg =
    '<svg viewBox="0 0 48 48" fill="none" stroke="#F4B41A" stroke-width="5"><circle cx="24" cy="24" r="13"/></svg>';
  $("xoBoard").innerHTML = xo.b
    .map(
      (v, i) =>
        `<button type="button" class="xo-cell ${xo.win.includes(i) ? "is-win" : ""}" data-x="${i}">${v === "X" ? xSvg : v === "O" ? oSvg : ""}</button>`,
    )
    .join("");
  $("xoBoard")
    .querySelectorAll("[data-x]")
    .forEach((b) => {
      b.onclick = () => moveXo(Number(b.dataset.x));
    });
  $("xoDraws").textContent = String(xo.d);
  $("xoLosses").textContent = String(xo.l);
}
function endXo(res) {
  xo.lock = true;
  xo.win = res.ln;
  if (res.w === "X") {
    app.records.xoWins += 1;
    $("xoStatus").textContent = "Siz yutdingiz!";
    beep(740, 0.16, "triangle");
    addCoins(25, "X–O g‘alabasi");
  } else if (res.w === "O") {
    xo.l += 1;
    app.gamesPlayed += 1;
    syncHUD();
    $("xoStatus").textContent = "Bot yutdi";
    beep(210, 0.2, "sawtooth");
  } else {
    xo.d += 1;
    addCoins(10, "Durang");
    $("xoStatus").textContent = "Durang";
  }
  renderXo();
}
function moveXo(i) {
  if (xo.lock || xo.b[i]) return;
  xo.b[i] = "X";
  beep(480, 0.06);
  let res = xoCheck(xo.b);
  if (res) return endXo(res);
  xo.lock = true;
  $("xoStatus").textContent = "Bot navbati...";
  renderXo();
  setTimeout(() => {
    const emp = xo.b.map((v, k) => (v ? null : k)).filter((v) => v !== null);
    let pick = emp[Math.floor(Math.random() * emp.length)];
    if ($("xoDiffSelect").value === "master" || Math.random() > 0.45) {
      pick =
        emp.find((k) => {
          const c = [...xo.b];
          c[k] = "O";
          return xoCheck(c)?.w === "O";
        }) ??
        emp.find((k) => {
          const c = [...xo.b];
          c[k] = "X";
          return xoCheck(c)?.w === "X";
        }) ??
        (!xo.b[4] ? 4 : pick);
    }
    if (pick !== undefined) xo.b[pick] = "O";
    beep(340, 0.06);
    res = xoCheck(xo.b);
    if (res) endXo(res);
    else {
      xo.lock = false;
      $("xoStatus").textContent = "Sizning navbat";
      renderXo();
    }
  }, 400);
}
function resetXo() {
  xo.b = Array(9).fill(null);
  xo.lock = false;
  xo.win = [];
  $("xoStatus").textContent = "Sizning navbat";
  renderXo();
}

function renderCatalog() {
  $("catalogCatTabs").innerHTML = [
    "Barchasi",
    "Ijod",
    "Boshqotirma",
    "Duel",
    "Strategiya",
  ]
    .map(
      (g) =>
        `<button type="button" class="filter-tab-btn ${app.catFilter === g ? "active" : ""}" data-cg="${g}">${g}</button>`,
    )
    .join("");
  $("catalogCatTabs")
    .querySelectorAll("[data-cg]")
    .forEach((b) => {
      b.onclick = () => {
        app.catFilter = b.dataset.cg;
        renderCatalog();
      };
    });
  const best = {
    draw: `Saqlangan: ${app.records.drawings} ta`,
    memory: app.records.memoryMoves
      ? `Eng kam: ${app.records.memoryMoves} har.`
      : "Yangi",
    rps: `G‘alaba: ${app.records.rpsWins}`,
    xo: `G‘alaba: ${app.records.xoWins}`,
  };
  const list = GAMES.filter(
    (g) =>
      (app.catFilter === "Barchasi" || g.genre === app.catFilter) &&
      `${g.title} ${g.desc}`
        .toLowerCase()
        .includes(app.catSearch.trim().toLowerCase()),
  );
  $("catalogGrid").innerHTML = list
    .map(
      (g) =>
        `<article class="cat-card"><div class="cat-img"><img src="${g.img}" referrerpolicy="no-referrer" alt="${g.title}" /></div><div class="cat-body"><div class="cat-meta">${g.genre} · ${g.players}</div><h3 class="font-display">${g.title}</h3><p>${g.desc}</p><div class="cat-foot"><span class="font-mono" style="font-size:12px;color:var(--ink-muted);">${best[g.id]}</span><button type="button" class="btn-coral" data-pg="${g.id}" style="min-height:36px;padding:6px 14px;font-size:12px;">Ochish</button></div></div></article>`,
    )
    .join("");
  $("catalogGrid")
    .querySelectorAll("[data-pg]")
    .forEach((b) => {
      b.onclick = () => {
        switchGame(b.dataset.pg);
        $("arena").scrollIntoView({ behavior: "smooth" });
      };
    });
}
function renderShop() {
  $("shopFilterTabs").innerHTML = ["Barchasi", "Skinlar", "Ovoz", "Turnirlar"]
    .map(
      (c) =>
        `<button type="button" class="filter-tab-btn ${app.shopFilter === c ? "active" : ""}" data-sc="${c}">${c}</button>`,
    )
    .join("");
  $("shopFilterTabs")
    .querySelectorAll("[data-sc]")
    .forEach((b) => {
      b.onclick = () => {
        app.shopFilter = b.dataset.sc;
        renderShop();
      };
    });
  $("shopGrid").innerHTML = SHOP.filter(
    (i) => app.shopFilter === "Barchasi" || i.cat === app.shopFilter,
  )
    .map((i) => {
      const c = app.cart.find((x) => x.id === i.id);
      return `<article class="shop-card"><div><div class="shop-top"><div><div class="shop-meta">${i.meta}</div><h3 class="font-display">${i.title}</h3></div><div class="shop-svg-badge">${i.icon}</div></div><p>${i.desc}</p></div><div class="shop-bottom"><strong class="font-mono shop-price">${fmtSom(i.price)}</strong>${c ? `<div class="qty-ctrl"><button type="button" data-sd="${i.id}">-</button><span class="font-mono">${c.qty}</span><button type="button" data-si="${i.id}">+</button></div>` : `<button type="button" class="btn-coral" data-sa="${i.id}" style="min-height:40px;padding:8px 16px;font-size:13px;">Savatga qo‘shish</button>`}</div></article>`;
    })
    .join("");
  $("shopGrid")
    .querySelectorAll("[data-sa]")
    .forEach((b) => {
      b.onclick = () => {
        const it = SHOP.find((x) => x.id === b.dataset.sa);
        app.cart.push({
          id: it.id,
          title: it.title,
          price: it.price,
          qty: 1,
          icon: it.icon,
        });
        beep(620, 0.08, "triangle");
        syncCart();
        renderShop();
        toast(`${it.title} qo‘shildi`);
      };
    });
  $("shopGrid")
    .querySelectorAll("[data-si]")
    .forEach((b) => {
      b.onclick = () => {
        app.cart.find((x) => x.id === b.dataset.si).qty += 1;
        syncCart();
        renderShop();
      };
    });
  $("shopGrid")
    .querySelectorAll("[data-sd]")
    .forEach((b) => {
      b.onclick = () => {
        const idx = app.cart.findIndex((x) => x.id === b.dataset.sd);
        if (--app.cart[idx].qty <= 0) app.cart.splice(idx, 1);
        syncCart();
        renderShop();
      };
    });
}
function renderLeaderboard() {
  const rows = [
    [
      "Sizning Rekordingiz",
      "Duel / X–O / Chizish",
      `${app.records.rpsWins + app.records.xoWins} g‘alaba`,
      `${app.coins} tanga`,
      true,
    ],
    ["Temur_PRO", "Tosh – Qaychi – Qog‘oz", "34 g‘alaba", "890 tanga", false],
    ["Madina_99", "Xotira Matritsasi", "11 urinish", "640 tanga", false],
    ["Shohruh_AI", "Taktik X–O Bot", "18 g‘alaba", "510 tanga", false],
  ];
  $("leaderboardTable").innerHTML =
    `<table class="lb-table"><thead><tr><th>#</th><th>O‘yinchi</th><th>Yo‘nalish</th><th>Natija</th><th>Jamg‘arma</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${r[4] ? "is-you" : ""}"><td class="font-mono">0${i + 1}</td><td>${r[0]}</td><td>${r[1]}</td><td class="font-mono">${r[2]}</td><td class="font-mono">${r[3]}</td></tr>`).join("")}</tbody></table>`;
}
function syncCart() {
  $("cartBadge").textContent = String(app.cart.reduce((s, i) => s + i.qty, 0));
  if (!app.cart.length) {
    $("cartBody").innerHTML =
      '<div style="text-align:center;padding:42px 16px;color:var(--ink-muted);">Savat bo‘sh.</div>';
    $("checkoutForm").classList.add("hidden");
    return;
  }
  $("checkoutForm").classList.remove("hidden");
  $("cartBody").innerHTML = app.cart
    .map(
      (it, idx) =>
        `<div class="cart-row"><div class="shop-svg-badge" style="width:44px;height:44px;">${it.icon}</div><div><strong style="font-size:14px;display:block;">${it.title}</strong><span class="font-mono" style="font-size:12px;color:var(--coral);">${fmtSom(it.price * it.qty)}</span></div><div class="qty-ctrl" style="height:34px;"><button type="button" data-cd="${idx}">-</button><span class="font-mono">${it.qty}</span><button type="button" data-ci="${idx}">+</button></div></div>`,
    )
    .join("");
  $("cartBody")
    .querySelectorAll("[data-ci]")
    .forEach((b) => {
      b.onclick = () => {
        app.cart[b.dataset.ci].qty += 1;
        syncCart();
        renderShop();
      };
    });
  $("cartBody")
    .querySelectorAll("[data-cd]")
    .forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.cd);
        if (--app.cart[i].qty <= 0) app.cart.splice(i, 1);
        syncCart();
        renderShop();
      };
    });
  const sub = app.cart.reduce((s, i) => s + i.price * i.qty, 0),
    pDisc = app.promo === "MARRA20" ? Math.round(sub * 0.2) : 0;
  const cBonus = Math.min(Math.floor(app.coins / 100) * 5000, 30000),
    cDisc = app.useCoins ? cBonus : 0;
  $("useCoinsText").textContent =
    `Tangalardan chegirma (${app.coins} tanga = -${fmtSom(cBonus)})`;
  $("cartTotals").innerHTML =
    `<div class="tot-row"><span>Asosiy:</span><span class="font-mono">${fmtSom(sub)}</span></div>${pDisc ? `<div class="tot-row" style="color:var(--coral);"><span>MARRA20 (-20%):</span><span class="font-mono">-${fmtSom(pDisc)}</span></div>` : ""}${cDisc ? `<div class="tot-row" style="color:#0F5132;"><span>Tangalar:</span><span class="font-mono">-${fmtSom(cDisc)}</span></div>` : ""}<div class="tot-row tot-final"><span>Jami:</span><span class="font-mono">${fmtSom(Math.max(0, sub - pDisc - cDisc))}</span></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  runLoader();
  switchGame("draw");
  initDrawApp();
  startMemory();
  initRps();
  resetXo();
  renderShop();
  syncHUD();
  syncCart();
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    $("scrollTrack").style.width =
      h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
  });
  $("heroQuickPlayBtn").onclick = () => {
    switchGame("draw");
    $("arena").scrollIntoView({ behavior: "smooth" });
  };
  $("soundToggleBtn").onclick = () => {
    app.soundOn = !app.soundOn;
    $("soundIconOn").classList.toggle("hidden", !app.soundOn);
    $("soundIconOff").classList.toggle("hidden", app.soundOn);
    $("soundLabel").textContent = app.soundOn
      ? "Ovoz yoqilgan"
      : "Ovoz o‘chirilgan";
  };
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("cartDrawer").classList.add("hidden");
  });
  $("memRestartBtn").onclick = startMemory;
  $("xoResetBtn").onclick = resetXo;
  $("catalogSearch").oninput = (e) => {
    app.catSearch = e.target.value;
    renderCatalog();
  };
  $("clearScoresBtn").onclick = () => {
    app.records = { drawings: 0, memoryMoves: null, rpsWins: 0, xoWins: 0 };
    app.gamesPlayed = 0;
    syncHUD();
    toast("Rekordlar tozalandi");
  };
  $("openCartBtn").onclick = () => {
    syncCart();
    $("cartDrawer").classList.remove("hidden");
  };
  $("closeCartBtn").onclick = () => $("cartDrawer").classList.add("hidden");
  $("cartDrawer").onclick = (e) => {
    if (e.target.id === "cartDrawer") $("cartDrawer").classList.add("hidden");
  };
  $("applyPromoBtn").onclick = () => {
    app.promo = $("promoInput").value.trim().toUpperCase();
    syncCart();
    toast(app.promo === "MARRA20" ? "MARRA20 (-20%) faol" : "Kod topilmadi");
  };
  $("useCoinsChk").onchange = (e) => {
    app.useCoins = e.target.checked;
    syncCart();
  };
  $("checkoutForm").onsubmit = (e) => {
    e.preventDefault();
    const g = $("chkGamer").value.trim();
    app.cart = [];
    syncCart();
    renderShop();
    $("cartBody").innerHTML =
      `<div style="padding:26px;border:1px solid var(--coral);background:#FFF6F2;text-align:center;"><strong class="font-mono" style="color:var(--coral);">Kod #MR-2026-${Math.floor(1000 + Math.random() * 8999)}</strong><p style="margin-top:8px;">Tabriklaymiz, ${g}! To‘plam faollashtirildi.</p></div>`;
  };
  document.querySelectorAll("[data-launch]").forEach((a) => {
    a.onclick = () => switchGame(a.dataset.launch);
  });
  $("replayLoaderBtn").onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    runLoader();
  };
  $("scrollTopBtn").onclick = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });
  $("joinLeagueBtn").onclick = () => {
    const b = $("joinLeagueBtn");
    if (b.dataset.ok) return toast("Siz allaqachon turnir ro‘yxatidasiz");
    b.dataset.ok = "1";
    b.textContent = "Turnirga ro‘yxatdan o‘tdingiz";
    beep(700, 0.14, "triangle");
    addCoins(25, "Turnirga qo‘shilish");
  };
  $("ideaForm").onsubmit = (e) => {
    e.preventDefault();
    const a = $("ideaAuthor").value.trim();
    beep(660, 0.12, "triangle");
    toast(`Rahmat, ${a}! Taklifingiz ko‘rib chiqishga yuborildi.`);
    $("ideaForm").reset();
  };
  ["heroDownloadZipBtn", "downloadZipLink"].forEach((id) => {
    const el = $(id);
    if (el)
      el.onclick = async (e) => {
        e.preventDefault();
        toast("ZIP arxiv yuklanmoqda...");
        const b = await (await fetch("/marra-sayt.zip")).blob(),
          u = URL.createObjectURL(b),
          a = document.createElement("a");
        a.href = u;
        a.download = "marra-sayt.zip";
        a.click();
        setTimeout(() => URL.revokeObjectURL(u), 1500);
      };
  });
});