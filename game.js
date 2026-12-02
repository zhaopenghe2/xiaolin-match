(() => {
  const SIZE = 8;
  const TYPES = 6;
  const ICON_NAMES = ["红心", "双心", "小花", "草莓", "蝴蝶结", "星星"];
  const ICON_SVGS = [
    // heart
    `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 40.5S8 30 8 18.8C8 12.8 12.6 9 17.8 9c3.1 0 5.7 1.5 6.2 4.1C24.5 10.5 27.1 9 30.2 9 35.4 9 40 12.8 40 18.8 40 30 24 40.5 24 40.5Z"/></svg>`,
    // twin hearts
    `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M16.5 34S7 27.2 7 19.8C7 15.6 10 13 13.4 13c2 0 3.7 1 4.1 2.7.4-1.7 2.1-2.7 4.1-2.7 3.4 0 6.4 2.6 6.4 6.8C28 27.2 16.5 34 16.5 34Z"/><path fill="#fff" opacity=".92" d="M31.5 37S22 30.2 22 22.8C22 18.6 25 16 28.4 16c2 0 3.7 1 4.1 2.7.4-1.7 2.1-2.7 4.1-2.7 3.4 0 6.4 2.6 6.4 6.8C43 30.2 31.5 37 31.5 37Z"/></svg>`,
    // flower
    `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="14" r="7" fill="#fff"/><circle cx="34" cy="20" r="7" fill="#fff"/><circle cx="31" cy="31" r="7" fill="#fff"/><circle cx="17" cy="31" r="7" fill="#fff"/><circle cx="14" cy="20" r="7" fill="#fff"/><circle cx="24" cy="24" r="5.2" fill="#ffe08a"/></svg>`,
    // strawberry
    `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 42c-9.2-1.6-14.5-8.4-14.5-16.4C9.5 16.8 15.8 12 24 12s14.5 4.8 14.5 13.6C38.5 33.6 33.2 40.4 24 42Z"/><path fill="#7ed9a0" d="M18 13c2.2-3 4.4-4.8 6-5.5 1.6.7 3.8 2.5 6 5.5-2.3-.6-4.3-.9-6-.9s-3.7.3-6 .9Z"/><circle cx="18.5" cy="24" r="1.4" fill="#ff7b8a"/><circle cx="24" cy="28.5" r="1.4" fill="#ff7b8a"/><circle cx="29.5" cy="23.5" r="1.4" fill="#ff7b8a"/><circle cx="21" cy="33" r="1.2" fill="#ff7b8a"/><circle cx="28" cy="32.5" r="1.2" fill="#ff7b8a"/></svg>`,
    // bow
    `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 20c-2.4 0-4.2 1.8-4.2 4.2S21.6 28.4 24 28.4s4.2-1.8 4.2-4.2S26.4 20 24 20Zm-5.2 1.6C14.2 17.2 8.8 15.4 7.2 18.2c-1.4 2.5 1.5 6.5 6.4 9.2l5.2-5.8Zm10.4 0 5.2 5.8c4.9-2.7 7.8-6.7 6.4-9.2-1.6-2.8-7-1-11.6 3.4ZM18.8 28.8l-5.1 5.6c4.8 2.8 9.2 3.3 10.3.8.8-1.7-.4-4.2-5.2-6.4Zm10.4 0c-4.8 2.2-6 4.7-5.2 6.4 1.1 2.5 5.5 2 10.3-.8l-5.1-5.6Z"/></svg>`,
    // star
    `<svg class="glyph" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 8.5l4.4 9.8 10.6 1.2-8 7.2 2.3 10.4L24 31.8l-9.3 5.3 2.3-10.4-8-7.2 10.6-1.2L24 8.5Z"/></svg>`,
  ];
  const BASE_MOVES = 20;
  const BASE_TARGET = 500;
  const HER_NAME = "小琳";
  const SWIPE_THRESHOLD = 22;
  const SWAP_MS = 160;
  const POP_MS = 240;
  const FALL_MS = 380;

  const LOVE_NOTES = [
    `${HER_NAME}，今天也想把最好的一关，留给你。`,
    `消除一排，就像想起你一次。`,
    `你笑起来的时候，比满分还甜。`,
    `${HER_NAME}，愿我们的故事能一直下一关。`,
    `这局的小心心，都是写给你的。`,
    `步数有限，想你无限。`,
    `和你在一起的日子，像连续消除一样开心。`,
    `${HER_NAME}，你是我最想解锁的关卡。`,
  ];

  const WIN_LINES = [
    `${HER_NAME}，这一关的甜蜜值，全部归你。`,
    `过关啦！像第一次牵手那样开心。`,
    `又靠近你一点了。继续约会吧？`,
    `满分心意已送达：我很喜欢你。`,
  ];

  const LOSE_LINES = [
    `没关系，喜欢你这件事我可以重来无数次。`,
    `差一点点也好，说明还想再陪你玩一会。`,
    `${HER_NAME}，再来一次，好不好？`,
  ];

  const COMBO_WORDS = ["甜蜜连击", "心动爆发", "超甜连锁", "爱意翻倍"];

  const boardEl = document.getElementById("board");
  const boardWrap = document.getElementById("board-wrap");
  const fxLayer = document.getElementById("fx-layer");
  const comboBanner = document.getElementById("combo-banner");
  const scoreEl = document.getElementById("score");
  const movesEl = document.getElementById("moves");
  const levelEl = document.getElementById("level");
  const targetEl = document.getElementById("target");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlay-title");
  const overlayMsg = document.getElementById("overlay-msg");
  const overlayBtn = document.getElementById("overlay-btn");
  const restartBtn = document.getElementById("restart-btn");
  const musicBtn = document.getElementById("music-btn");
  const bgmEl = document.getElementById("bgm");
  const loveNoteEl = document.getElementById("love-note");
  const petalsEl = document.getElementById("petals");

  let grid = [];
  let cells = [];
  let selected = null;
  let busy = false;
  let score = 0;
  let moves = BASE_MOVES;
  let level = 1;
  let target = BASE_TARGET;
  let playing = false;
  let pointer = null;
  let ignoreClickUntil = 0;
  let audioCtx = null;
  let musicOn = false;

  if (bgmEl) {
    bgmEl.volume = 0.38;
  }

  function updateMusicButton() {
    if (!musicBtn) return;
    musicBtn.setAttribute("aria-pressed", musicOn ? "true" : "false");
    musicBtn.textContent = musicOn ? "♪ 音乐开" : "♪ 音乐关";
  }

  async function startBgm() {
    if (!bgmEl) return;
    try {
      bgmEl.muted = false;
      await bgmEl.play();
      musicOn = true;
      updateMusicButton();
    } catch (_) {
      musicOn = false;
      updateMusicButton();
    }
  }

  function stopBgm() {
    if (!bgmEl) return;
    bgmEl.pause();
    musicOn = false;
    updateMusicButton();
  }

  async function toggleMusic() {
    ensureAudio();
    if (musicOn) stopBgm();
    else await startBgm();
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, duration = 0.08, type = "sine", gain = 0.045, slide = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slide) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, freq + slide),
        ctx.currentTime + duration
      );
    }
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  }

  function sfxSwap() {
    playTone(520, 0.05, "triangle", 0.03);
  }

  function sfxPop(combo = 1) {
    playTone(660 + combo * 80, 0.07, "sine", 0.05, 180);
  }

  function sfxCombo(combo) {
    playTone(520 + combo * 90, 0.1, "triangle", 0.055, 260);
  }

  function sfxFail() {
    playTone(220, 0.1, "sine", 0.03, -80);
  }

  function sfxWin() {
    [523, 659, 784].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.12, "triangle", 0.05), i * 90);
    });
  }

  function setLoveNote(text) {
    loveNoteEl.classList.remove("note-pop");
    void loveNoteEl.offsetWidth;
    loveNoteEl.textContent = text;
    loveNoteEl.classList.add("note-pop");
  }

  function spawnPetals() {
    petalsEl.innerHTML = "";
    for (let i = 0; i < 14; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = pick(["🌸", "💗", "✨", "💕"]);
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDuration = `${7 + Math.random() * 8}s`;
      petal.style.animationDelay = `${Math.random() * 6}s`;
      petal.style.fontSize = `${0.8 + Math.random() * 0.7}rem`;
      petalsEl.appendChild(petal);
    }
  }

  function getStep() {
    const styles = getComputedStyle(boardEl);
    const gap = parseFloat(styles.gap) || 6;
    const tile = cells[0]?.offsetWidth || 48;
    return tile + gap;
  }

  function cellCenter(r, c) {
    const el = cells[idx(r, c)];
    if (!el) return null;
    const boardRect = boardEl.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left - boardRect.left + rect.width / 2,
      y: rect.top - boardRect.top + rect.height / 2,
    };
  }

  function spawnSparks(r, c, icon) {
    const center = cellCenter(r, c);
    if (!center) return;
    for (let i = 0; i < 6; i += 1) {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.textContent = i % 2 === 0 ? icon : "✨";
      const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
      const dist = 28 + Math.random() * 26;
      spark.style.left = `${center.x}px`;
      spark.style.top = `${center.y}px`;
      spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      fxLayer.appendChild(spark);
      setTimeout(() => spark.remove(), 450);
    }
  }

  function spawnScoreFloat(r, c, points) {
    const center = cellCenter(r, c);
    if (!center) return;
    const node = document.createElement("span");
    node.className = "score-float";
    node.textContent = `+${points}`;
    node.style.left = `${center.x}px`;
    node.style.top = `${center.y}px`;
    fxLayer.appendChild(node);
    setTimeout(() => node.remove(), 700);
  }

  function showCombo(combo) {
    if (combo < 2) return;
    comboBanner.textContent = `${pick(COMBO_WORDS)} x${combo}`;
    comboBanner.classList.remove("hidden", "combo-pop");
    void comboBanner.offsetWidth;
    comboBanner.classList.add("combo-pop");
    sfxCombo(combo);
    clearTimeout(showCombo._timer);
    showCombo._timer = setTimeout(() => {
      comboBanner.classList.add("hidden");
    }, 700);
  }

  function shakeBoard(power = 1) {
    boardWrap.classList.remove("shake");
    boardWrap.style.setProperty("--shake", `${Math.min(3, 1 + power)}px`);
    void boardWrap.offsetWidth;
    boardWrap.classList.add("shake");
    setTimeout(() => boardWrap.classList.remove("shake"), 320);
  }

  function pulseScore() {
    scoreEl.classList.remove("value-pop");
    void scoreEl.offsetWidth;
    scoreEl.classList.add("value-pop");
  }

  function burstHearts(count = 8) {
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.className = "float-heart";
      heart.textContent = pick(["💗", "💕", "✨"]);
      heart.style.left = `${20 + Math.random() * 60}%`;
      heart.style.top = `${40 + Math.random() * 30}%`;
      heart.style.animationDelay = `${i * 0.04}s`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1100);
    }
  }

  function randType() {
    return Math.floor(Math.random() * TYPES);
  }

  function createGrid() {
    grid = Array.from({ length: SIZE }, () =>
      Array.from({ length: SIZE }, () => randType())
    );

    let guard = 0;
    while (findMatches().length && guard < 80) {
      for (const { r, c } of findMatches()) {
        grid[r][c] = randType();
      }
      guard += 1;
    }
  }

  function idx(r, c) {
    return r * SIZE + c;
  }

  function makeTile(r, c, type, extraClass = "") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tile type-${type}${extraClass ? ` ${extraClass}` : ""}`;
    btn.innerHTML = ICON_SVGS[type];
    btn.dataset.r = String(r);
    btn.dataset.c = String(c);
    btn.setAttribute("aria-label", `第${r + 1}行第${c + 1}列 ${ICON_NAMES[type]}`);
    btn.addEventListener("pointerdown", onPointerDown);
    btn.addEventListener("click", onTileClick);
    return btn;
  }

  function renderBoard(options = {}) {
    const { falls = null, spawnFrom = null, animateIn = true } = options;
    boardEl.innerHTML = "";
    cells = [];
    const step = (() => {
      const probe = document.createElement("div");
      probe.style.cssText = "position:absolute;visibility:hidden;width:var(--tile);height:var(--tile)";
      boardEl.appendChild(probe);
      const size = probe.offsetWidth || 48;
      probe.remove();
      const gap = parseFloat(getComputedStyle(boardEl).gap) || 6;
      return size + gap;
    })();

    for (let r = 0; r < SIZE; r += 1) {
      for (let c = 0; c < SIZE; c += 1) {
        const fall = falls?.[r]?.[c] || 0;
        const spawned = spawnFrom?.[r]?.[c] || 0;
        const dropRows = fall || spawned;
        const drop = dropRows * step;
        const cls = animateIn && !drop ? "spawn-in" : "";
        const btn = makeTile(r, c, grid[r][c], cls);
        if (drop) {
          btn.classList.add("falling");
          btn.style.transform = `translateY(${-drop}px)`;
          btn.style.transitionDelay = `${Math.min(dropRows, 6) * 18}ms`;
        }
        boardEl.appendChild(btn);
        cells.push(btn);
      }
    }

    if (falls || spawnFrom) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          cells.forEach((el) => {
            if (!el.classList.contains("falling")) return;
            el.style.transform = "translateY(0)";
          });
        });
      });
    }
  }

  function neighborFromSwipe(start, dx, dy) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_THRESHOLD) return null;
    if (Math.abs(dx) > Math.abs(dy)) {
      const c = start.c + (dx > 0 ? 1 : -1);
      if (c < 0 || c >= SIZE) return null;
      return { r: start.r, c };
    }
    const r = start.r + (dy > 0 ? 1 : -1);
    if (r < 0 || r >= SIZE) return null;
    return { r, c: start.c };
  }

  function resetPointerVisual() {
    if (!pointer) return;
    const el = cells[idx(pointer.r, pointer.c)];
    if (el) {
      el.classList.remove("dragging");
      el.style.transform = "";
      el.style.transition = "";
    }
  }

  function onPointerDown(e) {
    if (!playing || busy) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    ensureAudio();

    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    pointer = {
      id: e.pointerId,
      r,
      c,
      x: e.clientX,
      y: e.clientY,
      swiped: false,
    };

    e.currentTarget.classList.add("dragging");
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    if (!pointer || pointer.id !== e.pointerId || pointer.swiped) return;

    const dx = e.clientX - pointer.x;
    const dy = e.clientY - pointer.y;
    const el = cells[idx(pointer.r, pointer.c)];
    if (el) {
      const dragX = Math.max(-30, Math.min(30, dx * 0.4));
      const dragY = Math.max(-30, Math.min(30, dy * 0.4));
      el.style.transition = "none";
      el.style.transform = `translate(${dragX}px, ${dragY}px) scale(1.08)`;
    }

    const target = neighborFromSwipe(pointer, dx, dy);
    if (!target) return;

    pointer.swiped = true;
    ignoreClickUntil = Date.now() + 450;
    resetPointerVisual();
    const from = { r: pointer.r, c: pointer.c };
    pointer = null;
    trySwap(from, target);
  }

  function onPointerUp(e) {
    if (!pointer || pointer.id !== e.pointerId) return;
    const swiped = pointer.swiped;
    resetPointerVisual();
    pointer = null;
    if (swiped) ignoreClickUntil = Date.now() + 450;
  }

  function onPointerCancel(e) {
    if (!pointer || pointer.id !== e.pointerId) return;
    resetPointerVisual();
    pointer = null;
  }

  function updateHud() {
    scoreEl.textContent = String(score);
    movesEl.textContent = String(moves);
    levelEl.textContent = String(level);
    targetEl.textContent = String(target);
  }

  function showOverlay(title, msg, btnText) {
    overlayTitle.textContent = title;
    overlayMsg.textContent = msg;
    overlayBtn.textContent = btnText;
    overlay.classList.remove("hidden");
  }

  function hideOverlay() {
    overlay.classList.add("hidden");
  }

  function findMatches() {
    const matched = new Set();

    for (let r = 0; r < SIZE; r += 1) {
      let run = 1;
      for (let c = 1; c <= SIZE; c += 1) {
        const same = c < SIZE && grid[r][c] === grid[r][c - 1];
        if (same) run += 1;
        else {
          if (run >= 3) {
            for (let k = 0; k < run; k += 1) matched.add(`${r},${c - 1 - k}`);
          }
          run = 1;
        }
      }
    }

    for (let c = 0; c < SIZE; c += 1) {
      let run = 1;
      for (let r = 1; r <= SIZE; r += 1) {
        const same = r < SIZE && grid[r][c] === grid[r - 1][c];
        if (same) run += 1;
        else {
          if (run >= 3) {
            for (let k = 0; k < run; k += 1) matched.add(`${r - 1 - k},${c}`);
          }
          run = 1;
        }
      }
    }

    return [...matched].map((key) => {
      const [r, c] = key.split(",").map(Number);
      return { r, c };
    });
  }

  function adjacent(a, b) {
    return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
  }

  function swapGrid(a, b) {
    const tmp = grid[a.r][a.c];
    grid[a.r][a.c] = grid[b.r][b.c];
    grid[b.r][b.c] = tmp;
  }

  async function animateSwap(a, b) {
    const elA = cells[idx(a.r, a.c)];
    const elB = cells[idx(b.r, b.c)];
    const step = getStep();
    const dx = (b.c - a.c) * step;
    const dy = (b.r - a.r) * step;

    elA.classList.add("swap");
    elB.classList.add("swap");
    elA.style.transform = `translate(${dx}px, ${dy}px) scale(1.05)`;
    elB.style.transform = `translate(${-dx}px, ${-dy}px) scale(1.05)`;
    sfxSwap();

    await sleep(SWAP_MS);

    elA.classList.remove("swap");
    elB.classList.remove("swap");
    elA.style.transform = "";
    elB.style.transform = "";
  }

  function syncTilesFromGrid() {
    for (let r = 0; r < SIZE; r += 1) {
      for (let c = 0; c < SIZE; c += 1) {
        const el = cells[idx(r, c)];
        const type = grid[r][c];
        el.className = `tile type-${type}`;
        el.innerHTML = ICON_SVGS[type];
        el.dataset.r = String(r);
        el.dataset.c = String(c);
        el.style.transform = "";
      }
    }
  }

  async function clearMatches(matches, combo) {
    const unique = new Map(matches.map((m) => [`${m.r},${m.c}`, m]));
    const list = [...unique.values()];
    if (!list.length) return { cleared: 0, points: 0 };

    for (const { r, c } of list) {
      const el = cells[idx(r, c)];
      el.classList.add("matched");
      spawnSparks(r, c, "✦");
    }

    const base = list.length * 10 + Math.max(0, list.length - 3) * 20;
    const points = base * level * combo;
    const perTile = Math.max(1, Math.round(points / list.length));
    const mid = list[Math.floor(list.length / 2)];
    spawnScoreFloat(mid.r, mid.c, points);
    list.forEach(({ r, c }, i) => {
      if (i === Math.floor(list.length / 2)) return;
      if (i % 2 === 0) spawnScoreFloat(r, c, perTile);
    });

    score += points;
    updateHud();
    pulseScore();
    sfxPop(combo);
    if (list.length >= 4 || combo >= 2) shakeBoard(combo * 0.6);
    if (list.length >= 5 || combo >= 3) burstHearts(8);

    await sleep(POP_MS);

    for (const { r, c } of list) {
      grid[r][c] = -1;
    }

    return { cleared: list.length, points };
  }

  async function collapseAndFill() {
    const falls = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
    const spawnFrom = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
    const next = Array.from({ length: SIZE }, () => Array(SIZE).fill(-1));

    for (let c = 0; c < SIZE; c += 1) {
      let write = SIZE - 1;
      for (let r = SIZE - 1; r >= 0; r -= 1) {
        if (grid[r][c] === -1) continue;
        next[write][c] = grid[r][c];
        falls[write][c] = write - r;
        write -= 1;
      }
      let spawned = 0;
      while (write >= 0) {
        spawned += 1;
        next[write][c] = randType();
        // Fall in from above the board with staggered height
        spawnFrom[write][c] = write + 1 + spawned;
        write -= 1;
      }
    }

    grid = next;
    renderBoard({ falls, spawnFrom, animateIn: false });
    await sleep(FALL_MS);
    cells.forEach((el) => {
      el.classList.remove("falling");
      el.style.transform = "";
      el.style.transition = "";
    });
  }

  async function resolveBoard() {
    let totalCleared = 0;
    let combo = 0;
    let matches = findMatches();

    while (matches.length) {
      combo += 1;
      showCombo(combo);
      const result = await clearMatches(matches, combo);
      totalCleared += result.cleared;
      await collapseAndFill();
      matches = findMatches();
    }

    if (totalCleared >= 6) setLoveNote(pick(LOVE_NOTES));
    return totalCleared;
  }

  function clearSelection() {
    if (selected) {
      cells[idx(selected.r, selected.c)]?.classList.remove("selected");
    }
    selected = null;
  }

  async function trySwap(a, b) {
    if (!adjacent(a, b)) {
      clearSelection();
      selected = { ...b };
      cells[idx(b.r, b.c)].classList.add("selected");
      return;
    }

    busy = true;
    clearSelection();
    ensureAudio();

    await animateSwap(a, b);
    swapGrid(a, b);
    syncTilesFromGrid();

    const matches = findMatches();
    if (!matches.length) {
      await animateSwap(a, b);
      swapGrid(a, b);
      syncTilesFromGrid();
      sfxFail();
      busy = false;
      return;
    }

    moves -= 1;
    updateHud();
    await resolveBoard();
    busy = false;
    checkEnd();
  }

  function onTileClick(e) {
    if (!playing || busy) return;
    if (Date.now() < ignoreClickUntil) return;
    ensureAudio();

    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    const pos = { r, c };

    if (!selected) {
      selected = pos;
      e.currentTarget.classList.add("selected");
      return;
    }

    if (selected.r === r && selected.c === c) {
      clearSelection();
      return;
    }

    trySwap(selected, pos);
  }

  function checkEnd() {
    if (score >= target) {
      playing = false;
      burstHearts(14);
      sfxWin();
      showOverlay(
        `${HER_NAME}，过关啦`,
        `${pick(WIN_LINES)}（甜蜜值 ${score}）`,
        "继续下一场约会"
      );
      overlayBtn.dataset.mode = "next";
      return;
    }

    if (moves <= 0) {
      playing = false;
      showOverlay(
        "再陪我玩一会",
        `${pick(LOSE_LINES)}目标心意还差 ${Math.max(0, target - score)}`,
        "再来一次"
      );
      overlayBtn.dataset.mode = "retry";
    }
  }

  function startLevel(resetScore = true) {
    if (resetScore) score = 0;
    moves = BASE_MOVES + Math.floor((level - 1) / 2);
    target = BASE_TARGET + (level - 1) * 350;
    fxLayer.innerHTML = "";
    createGrid();
    renderBoard({ animateIn: true });
    updateHud();
    clearSelection();
    busy = false;
    playing = true;
    setLoveNote(pick(LOVE_NOTES));
    hideOverlay();
  }

  function nextLevel() {
    level += 1;
    startLevel(true);
  }

  function boot() {
    spawnPetals();
    createGrid();
    renderBoard({ animateIn: true });
    updateHud();
    setLoveNote("今天也想把最好的一关，留给你。");
    showOverlay(
      `${HER_NAME}，这是送给你的`,
      "一款只为你做的开心消消乐。手机滑动或点选相邻方块，把甜蜜收集满，好不好？",
      "开始我们的第一关"
    );
    overlayBtn.dataset.mode = "start";
  }

  document.addEventListener("pointermove", onPointerMove);
  document.addEventListener("pointerup", onPointerUp);
  document.addEventListener("pointercancel", onPointerCancel);
  boardEl.addEventListener(
    "touchmove",
    (e) => {
      if (pointer) e.preventDefault();
    },
    { passive: false }
  );

  overlayBtn.addEventListener("click", () => {
    ensureAudio();
    startBgm();
    const mode = overlayBtn.dataset.mode;
    if (mode === "next") nextLevel();
    else startLevel(true);
  });

  restartBtn.addEventListener("click", () => {
    ensureAudio();
    startBgm();
    level = 1;
    startLevel(true);
  });

  musicBtn?.addEventListener("click", () => {
    toggleMusic();
  });

  updateMusicButton();
  boot();
})();
