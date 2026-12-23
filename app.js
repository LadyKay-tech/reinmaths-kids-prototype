(() => {
  const app = document.getElementById("app");

  const BANDS = {
    little: {
      id: "little",
      label: "6–8",
      name: "Little explorers",
      skin: "little",
      unit: "Number Meadow · Unit 1",
      region: "Number Meadow",
      nextRegion: "Fraction Forest",
      hello: "Hi! I’m Pi. Let’s play with numbers!",
      questWord: "adventure",
      free: q("What is 6 + 5?", ["10", "11", "12", "9"], "11", "Count on from 6. Six, then five more: 7, 8, 9, 10, 11."),
      placement: [
        q("What is 4 + 3?", ["6", "7", "8", "5"], "7", "Count on from 4: 5, 6, 7."),
        q("□ ÷ 2 = 6. What is □?", ["3", "8", "12", "4"], "12", "What number, shared into 2 equal groups, gives 6?"),
        q("Which is bigger?", ["1/2", "1/4", "They are equal", "1/8"], "1/2", "A half is more than a quarter."),
      ],
      lesson: [
        q("What is 8 + 7?", ["14", "15", "16", "13"], "15", "Start at 8 and count on 7."),
        q("□ ÷ 2 = 6. What is □?", ["3", "8", "12", "10"], "12", "Two groups of 6 make 12."),
        q("Half of 10 is…", ["2", "4", "5", "8"], "5", "Split 10 into two equal groups."),
        q("Which fraction is bigger?", ["1/4", "3/4", "They match", "1/8"], "3/4", "Three quarters is more than one quarter."),
      ],
      snap: {
        scribble: "8 + 7\n8 + 2 = 10\n10 + 5 = 15",
        typed: "8 + 7 = 15",
        note: "Pi read the working: you made 10 first, then added 5. Nice counting on.",
      },
    },
    core: {
      id: "core",
      label: "9–11",
      name: "Adventurers",
      skin: "core",
      unit: "Fraction Forest · Unit 2",
      region: "Fraction Forest",
      nextRegion: "Algebra Peaks",
      hello: "I’m Pi. Fraction Forest is waiting!",
      questWord: "adventure",
      free: q("What is 3/4 of 12?", ["3", "6", "9", "8"], "9", "A quarter of 12 is 3, so three quarters is 9."),
      placement: [
        q("What is 1/2 of 10?", ["2", "4", "5", "8"], "5", "Half means two equal shares."),
        q("1/2 + 1/4 = ?", ["2/6", "3/4", "1/4", "2/4"], "3/4", "Write 1/2 as 2/4, then add 1/4."),
        q("Simplify 4/8.", ["4/8", "1/2", "2/8", "1/4"], "1/2", "Divide the top and bottom by 4."),
      ],
      lesson: [
        q("What is 1/2 + 1/4?", ["2/6", "3/4", "1/6", "2/4"], "3/4", "Change 1/2 into 2/4, then add the quarters."),
        q("Simplify 6/8.", ["6/8", "3/4", "2/4", "1/2"], "3/4", "Divide 6 and 8 by 2."),
        q("What is 2/3 of 9?", ["3", "6", "2", "9"], "6", "One third of 9 is 3, so two thirds is 6."),
        q("Which equals 2/4?", ["1/4", "1/2", "2/2", "3/4"], "1/2", "2/4 and 1/2 are the same amount."),
      ],
      snap: {
        scribble: "1/2 + 1/4\n= 2/4 + 1/4\n= 3/4",
        typed: "1/2 + 1/4 = 3/4",
        note: "Pi read the working: you renamed 1/2 as 2/4 before adding.",
      },
    },
    quest: {
      id: "quest",
      label: "12–18",
      name: "Quest mode",
      skin: "quest",
      unit: "Algebra Peaks · Unit 2",
      region: "Algebra Peaks",
      nextRegion: "Shape Bay",
      hello: "Quest mode on. Let’s solve for x.",
      questWord: "quest",
      free: q("Solve 3x + 7 = 22. What is x?", ["3", "5", "7", "15"], "5", "Subtract 7 from both sides, then divide by 3."),
      placement: [
        q("Solve x + 9 = 14.", ["4", "5", "6", "23"], "5", "Take 9 from both sides."),
        q("Solve 3x + 7 = 22.", ["3", "5", "7", "15"], "5", "Subtract 7, then divide by 3."),
        q("If y = 2x + 1 and x = 4, y = ?", ["8", "9", "7", "6"], "9", "2 × 4 = 8, then add 1."),
      ],
      lesson: [
        q("Solve 3x + 7 = 22.", ["3", "5", "7", "15"], "5", "Subtract 7 from both sides: 3x = 15. Then divide by 3."),
        q("Solve 2(x − 3) = 10.", ["5", "8", "4", "2"], "8", "Divide both sides by 2: x − 3 = 5. Then add 3."),
        q("Solve 5x − 4 = 3x + 8.", ["4", "6", "2", "12"], "6", "Collect x terms: 2x = 12, so x = 6."),
        q("y = 2x + 1 and x = 4. What is y?", ["8", "9", "7", "5"], "9", "Substitute: 2 × 4 + 1 = 9."),
      ],
      snap: {
        scribble: "3x + 7 = 22\n3x = 15\nx = 5",
        typed: "3x + 7 = 22 → x = 5",
        note: "Pi read the working: you subtracted 7, then divided by 3. Clear steps.",
      },
    },
  };

  function q(prompt, answers, correct, hint) {
    return { prompt, answers, correct, hint };
  }

  function cells(filled, total, tone) {
    return `<div class="frac-cells" style="--n:${total}">${Array.from({ length: total }, (_, i) =>
      `<i class="${i < filled ? "on" : ""} ${tone || ""}"></i>`
    ).join("")}</div>`;
  }

  function dots(count, tone) {
    return `<div class="dot-pack">${Array.from({ length: count }, () => `<i class="${tone || ""}"></i>`).join("")}</div>`;
  }

  function mathVisual(question) {
    const p = question.prompt;
    if (p.includes("1/2 + 1/4") || p === "1/2 + 1/4 = ?") {
      return `<div class="math-stage" aria-hidden="true">
        <div class="frac-pic">${cells(2, 4, "gold")}<span>1/2 = 2/4</span></div>
        <b>+</b>
        <div class="frac-pic">${cells(1, 4, "coral")}<span>1/4</span></div>
      </div>`;
    }
    if (p.includes("6/8")) {
      return `<div class="math-stage" aria-hidden="true"><div class="frac-pic wide">${cells(6, 8, "leaf")}<span>6 of 8 equal parts</span></div></div>`;
    }
    if (p.includes("4/8")) {
      return `<div class="math-stage" aria-hidden="true"><div class="frac-pic wide">${cells(4, 8, "sky")}<span>4 of 8 equal parts</span></div></div>`;
    }
    if (p.includes("2/3 of 9")) {
      return `<div class="math-stage groups" aria-hidden="true">
        <div class="group">${dots(3, "gold")}</div>
        <div class="group">${dots(3, "coral")}</div>
        <div class="group dim">${dots(3, "")}</div>
      </div>`;
    }
    if (p.includes("2/4") || p.includes("1/2 of 10") || p.includes("Half of 10")) {
      return `<div class="math-stage" aria-hidden="true"><div class="frac-pic wide">${cells(1, 2, "gold")}<span>one half</span></div></div>`;
    }
    if (p.includes("3/4 of 12")) {
      return `<div class="math-stage" aria-hidden="true"><div class="frac-pic wide">${cells(9, 12, "coral")}<span>3/4 of 12 counters</span></div></div>`;
    }
    if (p.includes("1/4") && p.includes("bigger")) {
      return `<div class="math-stage" aria-hidden="true">
        <div class="frac-pic">${cells(1, 4, "sky")}<span>1/4</span></div>
        <div class="frac-pic">${cells(3, 4, "gold")}<span>3/4</span></div>
      </div>`;
    }
    if (p.includes("Which is bigger")) {
      return `<div class="math-stage" aria-hidden="true">
        <div class="frac-pic">${cells(1, 2, "gold")}<span>1/2</span></div>
        <div class="frac-pic">${cells(1, 4, "sky")}<span>1/4</span></div>
      </div>`;
    }
    if (p.includes("6 + 5") || p.includes("8 + 7") || p.includes("4 + 3")) {
      const left = p.includes("6 + 5") ? 6 : p.includes("8 + 7") ? 8 : 4;
      const right = p.includes("6 + 5") ? 5 : p.includes("8 + 7") ? 7 : 3;
      return `<div class="math-stage" aria-hidden="true">${dots(left, "gold")}<b>+</b>${dots(right, "coral")}</div>`;
    }
    if (p.includes("÷ 2")) {
      return `<div class="math-stage" aria-hidden="true"><div class="share-box">□</div><b>shared into</b><div class="group">${dots(6, "leaf")}</div><div class="group">${dots(6, "leaf")}</div></div>`;
    }
    if (p.includes("3x + 7 = 22") || p.includes("x + 9 = 14") || p.includes("2(x") || p.includes("5x") || p.includes("y = 2x")) {
      return `<div class="math-stage balance" aria-hidden="true">
        <div class="pan">${p.includes("3x + 7") ? "3x + 7" : p.includes("x + 9") ? "x + 9" : p.includes("2(x") ? "2(x − 3)" : p.includes("5x") ? "5x − 4" : "2x + 1"}</div>
        <div class="beam"></div>
        <div class="pan">${p.includes("22") ? "22" : p.includes("14") ? "14" : p.includes("= 10") ? "10" : p.includes("3x + 8") ? "3x + 8" : "x = 4"}</div>
      </div>`;
    }
    return "";
  }

  const BADGES = [
    { id: "first", name: "First spark", icon: "✦", need: "lesson" },
    { id: "streak", name: "Streak keeper", icon: "🔥", need: "streak" },
    { id: "forest", name: "Forest finder", icon: "🌲", need: "lesson" },
    { id: "snap", name: "Working star", icon: "✎", need: "snap" },
    { id: "level", name: "Level finder", icon: "◎", need: "place" },
    { id: "chest", name: "Gem chest", icon: "💎", need: "chest" },
  ];

  const state = {
    screen: "welcome",
    band: null,
    muted: false,
    xp: 40,
    gems: 12,
    streak: 4,
    lessonXp: 0,
    lessonIndex: 0,
    picked: null,
    checked: null,
    hint: false,
    mode: "lesson",
    placeIndex: 0,
    placeScore: 0,
    rewardStep: 0,
    chestOpen: false,
    usedSnap: false,
    placed: false,
    toast: "",
    snapOpen: false,
    snapPhase: "idle",
    earned: { first: false, streak: false, forest: false, snap: false, level: false, chest: false },
    parentFrom: "welcome",
  };

  const SAMPLE = {
    minutes: 86,
    accuracy: 78,
    topics: 3,
    streak: 5,
    weeks: [42, 48, 51, 55, 60, 66, 72, 78],
  };

  function band() {
    return BANDS[state.band || "core"];
  }

  function pi(mood, size) {
    const eyes =
      mood === "think"
        ? `<ellipse cx="88" cy="80" rx="7" ry="8.5" fill="#022a20"/><ellipse cx="132" cy="80" rx="7" ry="8.5" fill="#022a20"/><path d="M78 66h18M124 66h18" stroke="#022a20" stroke-width="3.5" stroke-linecap="round"/>`
        : mood === "oops"
          ? `<ellipse cx="88" cy="82" rx="7" ry="8.5" fill="#022a20"/><ellipse cx="132" cy="82" rx="7" ry="8.5" fill="#022a20"/><path d="M78 68c6-5 14-5 20 0M122 68c6-5 14-5 20 0" fill="none" stroke="#022a20" stroke-width="3.5" stroke-linecap="round"/>`
          : `<ellipse cx="88" cy="80" rx="7.5" ry="9" fill="#022a20"/><ellipse cx="132" cy="80" rx="7.5" ry="9" fill="#022a20"/><circle cx="90.5" cy="77" r="2.5" fill="#fff"/><circle cx="134.5" cy="77" r="2.5" fill="#fff"/>`;
    const mouth =
      mood === "cheer" || mood === "wave"
        ? `<path d="M98 94c7 11 25 11 32 0" fill="none" stroke="#022a20" stroke-width="4" stroke-linecap="round"/>`
        : mood === "oops"
          ? `<path d="M100 100c7-8 21-8 28 0" fill="none" stroke="#022a20" stroke-width="4" stroke-linecap="round"/>`
          : mood === "think"
            ? `<path d="M102 98h24" stroke="#022a20" stroke-width="4" stroke-linecap="round"/>`
            : `<path d="M100 94c6 8 22 8 28 0" fill="none" stroke="#022a20" stroke-width="4" stroke-linecap="round"/>`;
    const cls = ["pi", size || "", mood === "wave" ? "wave" : "", mood === "cheer" ? "cheer" : ""].join(" ");
    return `<svg class="${cls}" viewBox="0 0 220 240" aria-hidden="true">
      <ellipse cx="110" cy="228" rx="56" ry="8" fill="rgba(2,42,32,.16)"/>
      <rect x="64" y="98" width="34" height="112" rx="17" fill="#12856a"/>
      <rect x="122" y="98" width="34" height="112" rx="17" fill="#0d735c"/>
      <ellipse cx="81" cy="212" rx="22" ry="11" fill="#064639"/>
      <ellipse cx="139" cy="212" rx="22" ry="11" fill="#064639"/>
      <path d="M42 86c-16 2-22-16-10-28" fill="none" stroke="#fcbc23" stroke-width="20" stroke-linecap="round"/>
      <path d="M178 86c16 2 22-16 10-28" fill="none" stroke="#ff6f61" stroke-width="20" stroke-linecap="round"/>
      <rect x="30" y="54" width="160" height="52" rx="26" fill="#fcbc23"/>
      <rect x="30" y="78" width="160" height="28" rx="10" fill="#e0a40f"/>
      <circle cx="74" cy="90" r="7" fill="#ffb3a8"/>
      <circle cx="146" cy="90" r="7" fill="#ffb3a8"/>
      ${eyes}${mouth}
      <path d="M64 124c-24 10-30 30-18 44" fill="none" stroke="#ff6f61" stroke-width="14" stroke-linecap="round"/>
      <circle cx="44" cy="170" r="9" fill="#ff6f61"/>
      <g class="arm-r">
        <path d="M156 120c26-2 40-22 32-42" fill="none" stroke="#ff6f61" stroke-width="14" stroke-linecap="round"/>
        <circle cx="186" cy="74" r="10" fill="#ff6f61"/>
      </g>
    </svg>`;
  }

  function beep(kind) {
    if (state.muted) return;
    try {
      const ctx = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      const now = ctx.currentTime;
      if (kind === "ok") {
        o.frequency.setValueAtTime(523, now);
        o.frequency.setValueAtTime(784, now + 0.08);
      } else if (kind === "no") {
        o.frequency.setValueAtTime(220, now);
      } else {
        o.frequency.setValueAtTime(440, now);
      }
      g.gain.setValueAtTime(0.05, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      o.start(now);
      o.stop(now + 0.2);
    } catch (_) {}
  }

  function confetti() {
    const canvas = document.createElement("canvas");
    canvas.className = "confetti";
    const phone = document.getElementById("phone");
    canvas.width = phone.clientWidth;
    canvas.height = phone.clientHeight;
    phone.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const bits = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 80,
      r: 4 + Math.random() * 5,
      c: ["#fcbc23", "#ff6f61", "#6ec4f0", "#8b6cff", "#3cb56a"][Math.floor(Math.random() * 5)],
      v: 2 + Math.random() * 3,
      a: Math.random() * Math.PI,
    }));
    let frames = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach((b) => {
        b.y += b.v;
        b.x += Math.sin(b.a + frames / 8);
        ctx.fillStyle = b.c;
        ctx.fillRect(b.x, b.y, b.r, b.r * 0.6);
      });
      frames += 1;
      if (frames < 140) requestAnimationFrame(tick);
      else canvas.remove();
    };
    tick();
  }

  function needBand() {
    if (state.band) return true;
    document.querySelectorAll(".band").forEach((el) => el.classList.add("nudge"));
    state.toast = "Pick an age band first.";
    render();
    return false;
  }

  function go(screen) {
    state.screen = screen;
    state.toast = "";
    state.snapOpen = false;
    render();
  }

  function startLesson(mode) {
    if (!needBand()) return;
    state.mode = mode || "lesson";
    state.lessonIndex = 0;
    state.placeIndex = 0;
    state.placeScore = 0;
    state.lessonXp = 0;
    state.picked = null;
    state.checked = null;
    state.hint = false;
    state.usedSnap = false;
    go(mode === "place" ? "place" : "lesson");
  }

  function currentQuestion() {
    const b = band();
    if (state.screen === "place") return b.placement[state.placeIndex];
    if (state.mode === "free") return b.free;
    return b.lesson[state.lessonIndex];
  }

  function checkAnswer() {
    const question = currentQuestion();
    if (!state.picked) return;
    const ok = state.picked === question.correct;
    state.checked = ok ? "ok" : "no";
    state.hint = !ok;
    beep(ok ? "ok" : "no");
    if (ok) {
      if (state.screen === "place") state.placeScore += 1;
      else if (state.mode !== "free") state.lessonXp += 10;
      confetti();
    }
    render();
  }

  function continueAfter() {
    if (state.screen === "place") {
      if (state.placeIndex < band().placement.length - 1) {
        state.placeIndex += 1;
        state.picked = null;
        state.checked = null;
        state.hint = false;
        render();
        return;
      }
      state.placed = true;
      state.earned.level = true;
      go("map");
      return;
    }
    if (state.mode === "free") {
      go("welcome");
      return;
    }
    if (state.lessonIndex < band().lesson.length - 1) {
      state.lessonIndex += 1;
      state.picked = null;
      state.checked = null;
      state.hint = false;
      render();
      return;
    }
    finishLesson();
  }

  function finishLesson() {
    state.xp += state.lessonXp;
    state.streak += 1;
    state.gems += 8;
    state.earned.first = true;
    state.earned.streak = true;
    state.earned.forest = true;
    if (state.usedSnap) state.earned.snap = true;
    state.rewardStep = 0;
    state.chestOpen = false;
    state.rewardBurst = false;
    go("reward");
    animateXp();
  }

  function animateXp() {
    const el = document.getElementById("xp-count");
    if (!el) return;
    const target = state.lessonXp || 40;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900);
      el.textContent = "+" + Math.round(target * t) + " XP";
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = "+" + target + " XP";
    };
    requestAnimationFrame(tick);
  }

  function topbar() {
    return `<header class="topbar">
      <div class="stat" title="Streak"><span class="flame">🔥</span> ${state.streak}</div>
      <div class="stat" title="Gems">💎 ${state.gems}</div>
      <div class="stat" title="XP">✦ ${state.xp}</div>
      <button class="icon-btn" data-act="mute" aria-label="${state.muted ? "Unmute" : "Mute"}">${state.muted ? "🔇" : "🔊"}</button>
    </header>`;
  }

  function nav(active) {
    const items = [
      ["map", "🗺️", "Map"],
      ["practice", "✏️", "Practice"],
      ["badges", "🏅", "Badges"],
      ["family", "👨‍👩‍👧", "Family"],
    ];
    return `<nav class="bottom-nav">${items
      .map(
        ([id, ico, label]) =>
          `<button class="nav-btn ${active === id ? "active" : ""}" data-act="nav" data-screen="${id}"><span class="ico">${ico}</span>${label}</button>`
      )
      .join("")}</nav>`;
  }

  function welcome() {
    const b = state.band ? band() : null;
    return `<section class="screen welcome" data-screen="welcome">
      <div class="welcome-art"></div>
      <div class="cloud c1"></div>
      <div class="cloud c2"></div>
      <div class="welcome-top">
        <div class="brand-lockup"><img src="art/pi-logo.png" alt="" /> ReinMaths</div>
        <button class="icon-btn" data-act="mute" aria-label="Sound">${state.muted ? "🔇" : "🔊"}</button>
      </div>
      <div class="welcome-hero">
        ${pi("wave")}
        <div class="speech">${b ? b.hello : "I’m Pi. Pick your age, then start."}</div>
        <h2>Maths that feels like play</h2>
        <p class="sub">A kingdom of hills, puzzles and little wins.</p>
      </div>
      <div class="welcome-sheet">
        <p class="band-label">Who is learning today?</p>
        <div class="bands">
          ${Object.values(BANDS)
            .map(
              (item) => `<button class="band ${state.band === item.id ? "selected" : ""}" data-act="band" data-band="${item.id}">
                <strong>${item.label}</strong><span>${item.name}</span>
              </button>`
            )
            .join("")}
        </div>
        <div class="welcome-actions">
          <button class="btn btn-primary btn-block" data-act="start">Start my adventure</button>
          <button class="btn btn-ghost btn-block" data-act="free">Try a free question</button>
          <div class="welcome-row">
            <button class="text-link" data-act="place">Find your level</button>
            <button class="text-link" data-act="parent">I’m a parent</button>
          </div>
          <p class="concept-inline">Redesign concept · not the live product</p>
        </div>
      </div>
      ${state.toast ? `<div class="toast">${state.toast}</div>` : ""}
    </section>`;
  }

  function mapScreen() {
    const b = band();
    const nodes = [
      { id: 1, x: 28, y: 1040, kind: "done", label: "✓" },
      { id: 2, x: 62, y: 930, kind: "done", label: "✓" },
      { id: 3, x: 38, y: 810, kind: "done", label: "✓" },
      { id: 4, x: 68, y: 690, kind: "current", label: "★" },
      { id: 5, x: 34, y: 560, kind: "locked", label: "🔒" },
      { id: 6, x: 64, y: 440, kind: "locked", label: "🔒" },
      { id: 7, x: 40, y: 310, kind: "chest-node locked", label: "🎁" },
      { id: 8, x: 58, y: 180, kind: "locked", label: "🔒" },
    ];
    return `<section class="screen map-screen" data-screen="map">
      ${topbar()}
      <div class="unit-banner">
        <div>
          <h2>${b.unit}</h2>
          <p>${state.placed ? "Just right for you" : "Continue your path"}</p>
        </div>
        <span>4 / 8</span>
      </div>
      <div class="map-scroll" id="map-scroll">
        <div class="map-world">
          <div class="region-label" style="top:1088px">Number Meadow</div>
          <div class="region-label" style="top:640px">${b.region}</div>
          <div class="region-label" style="top:150px">${b.nextRegion}</div>
          <svg class="path-svg" viewBox="0 0 100 1180" preserveAspectRatio="none" aria-hidden="true">
            <path d="M28 1040 C 48 1000, 48 970, 62 930 C 74 890, 28 850, 38 810 C 48 770, 78 730, 68 690 C 58 650, 24 600, 34 560 C 44 520, 74 480, 64 440 C 54 400, 28 350, 40 310 C 52 270, 68 220, 58 180"
              fill="none" stroke="#fff8e8" stroke-width="8" stroke-linecap="round" stroke-dasharray="0.2 16"/>
          </svg>
          ${nodes
            .map((n) => {
              const left = n.x + "%";
              const top = n.y + "px";
              return `<button class="node ${n.kind}" style="left:${left};top:${top}" data-act="node" data-kind="${n.kind}" aria-label="Lesson ${n.id}">${n.label}</button>`;
            })
            .join("")}
          <div class="start-bubble" style="left:68%;top:690px">Start</div>
          <div class="map-pi" style="left:46%;top:690px">${pi("wave", "small")}</div>
        </div>
      </div>
      ${nav("map")}
      <p class="concept-tag">Redesign concept</p>
      ${state.toast ? `<div class="toast">${state.toast}</div>` : ""}
    </section>`;
  }

  function lessonScreen(kind) {
    const b = band();
    const question = currentQuestion();
    const total = kind === "place" ? b.placement.length : state.mode === "free" ? 1 : b.lesson.length;
    const index = kind === "place" ? state.placeIndex : state.mode === "free" ? 0 : state.lessonIndex;
    const pct = ((index + (state.checked === "ok" ? 1 : 0)) / total) * 100;
    const title =
      kind === "place" ? "Find your level" : state.mode === "free" ? "Free question" : b.unit;
    const mood = state.checked === "ok" ? "cheer" : state.checked === "no" ? "think" : "idle";
    return `<section class="screen lesson light-tag" data-screen="${kind === "place" ? "place" : "lesson"}">
      <div class="lesson-head">
        <button class="close-x" data-act="leave-lesson" aria-label="Close">×</button>
        <div class="progress" aria-label="Lesson progress"><i style="width:${pct}%"></i></div>
        <div class="stat" style="background:#efe9ff;color:#6848d6">✦ ${state.mode === "free" || kind === "place" ? state.xp : state.lessonXp}</div>
      </div>
      <div class="lesson-body">
        <p class="kicker">${title}</p>
        <div style="display:flex;gap:10px;align-items:center">${pi(mood, "tiny")}<p class="muted" style="margin:0">${
          state.checked === "ok" ? "Brilliant!" : state.checked === "no" ? "Nearly. Have another look." : b.hello
        }</p></div>
        <h2 class="question">${question.prompt}</h2>
        ${mathVisual(question)}
        <div class="answers">
          ${question.answers
            .map((ans) => {
              let cls = "answer";
              if (state.picked === ans) cls += " picked";
              if (state.checked && ans === question.correct) cls += " good";
              if (state.checked === "no" && state.picked === ans) cls += " bad";
              return `<button class="${cls}" data-act="pick" data-answer="${ans}">${ans}</button>`;
            })
            .join("")}
        </div>
      </div>
      <div class="lesson-foot">
        ${
          kind === "place"
            ? `<button class="text-link" data-act="skip-place">Skip to the map</button>`
            : ""
        }
        ${
          kind !== "place" && state.mode !== "free"
            ? `<button class="snap-btn" data-act="snap">Snap your working</button>`
            : ""
        }
        ${
          state.checked === "ok"
            ? ""
            : `<button class="btn btn-green btn-block" data-act="check" ${state.picked ? "" : "disabled"}>Check</button>`
        }
      </div>
      ${
        state.checked
          ? `<div class="feedback ${state.checked === "ok" ? "ok" : "no"}">
              <div class="feedback-burst" aria-hidden="true">${state.checked === "ok" ? "✦ ✦ ✦" : ""}</div>
              <div class="feedback-row">${pi(state.checked === "ok" ? "cheer" : "oops", "small")}
                <div>
                  <h3>${state.checked === "ok" ? "Brilliant!" : "Try this hint"}</h3>
                  <p>${
                    state.checked === "ok"
                      ? state.mode === "free" || kind === "place"
                        ? "You got it. No plan needed for this try."
                        : "That answer lights up the path."
                      : question.hint
                  }</p>
                  ${state.checked === "ok" && state.mode !== "free" && kind !== "place" ? `<div class="xp-pill">+10 XP</div>` : ""}
                </div>
              </div>
              <button class="btn ${state.checked === "ok" ? "btn-green" : "btn-primary"} btn-block" data-act="${
                state.checked === "ok" ? "continue" : "retry"
              }">${state.checked === "ok" ? "Continue" : "Try again"}</button>
            </div>`
          : ""
      }
      ${state.snapOpen ? snapSheet() : ""}
      <p class="concept-tag">Redesign concept</p>
    </section>`;
  }

  function snapSheet() {
    const snap = band().snap;
    let body = "";
    if (state.snapPhase === "idle") {
      body = `<div class="paper">${snap.scribble.replace(/\n/g, "<br>")}</div>
        <p class="muted">Demo only. This shows the handwritten-working idea. No camera or live AI is used.</p>
        <button class="btn btn-primary btn-block" data-act="snap-scan">Use this sample page</button>`;
    } else if (state.snapPhase === "scan") {
      body = `<div class="paper">${snap.scribble.replace(/\n/g, "<br>")}<div class="scan"></div></div>
        <p class="muted">Reading the sample working…</p>`;
    } else {
      body = `<div class="paper">${snap.scribble.replace(/\n/g, "<br>")}</div>
        <div class="typed">Typed maths: ${snap.typed}</div>
        <p>${snap.note}</p>
        <button class="btn btn-green btn-block" data-act="snap-close">Back to the question</button>`;
    }
    return `<div class="sheet-back" data-act="snap-close">
      <div class="sheet" data-stop="1">
        <h2>Snap your working</h2>
        ${body}
      </div>
    </div>`;
  }

  function rewardScreen() {
    return `<section class="screen reward" data-screen="reward">
      <div class="reward-spark s1">✦</div>
      <div class="reward-spark s2">◆</div>
      <div class="reward-spark s3">●</div>
      ${pi("cheer")}
      <h2>Lesson complete!</h2>
      <div class="xp-big" id="xp-count">+0 XP</div>
      <div class="reward-row">
        <div class="reward-chip"><span class="flame">🔥</span><b>${state.streak}</b><small>Streak +1</small></div>
        <div class="reward-chip"><span>💎</span><b>${state.chestOpen ? "+8" : "8"}</b><small>Gems</small></div>
        <div class="reward-chip"><span>✦</span><b>${state.xp}</b><small>Total XP</small></div>
      </div>
      <button class="chest-hit" data-act="chest" aria-label="${state.chestOpen ? "Chest opened" : "Open the treasure chest"}">
        <div class="chest ${state.chestOpen ? "open" : ""}">
          <div class="chest-lid"></div>
          <div class="chest-base"></div>
          <div class="chest-gem">💎</div>
          <div class="gem fly g1">💎</div>
          <div class="gem fly g2">💎</div>
          <div class="gem fly g3">💎</div>
        </div>
      </button>
      <p class="reward-note">${state.chestOpen ? "The chest spilled 8 gems." : "Tap the chest to open it."}</p>
      <div class="badge-reveal ${state.chestOpen ? "show" : ""}">
        <div class="badge-pop">🌲</div>
        <p>Badge unlocked: Forest finder</p>
      </div>
      <div class="reward-actions">
        <button class="btn btn-primary btn-block" data-act="reward-next">See family snapshot</button>
        <button class="btn btn-ghost btn-block" data-act="nav" data-screen="map">Back to the map</button>
      </div>
      <p class="concept-tag">Redesign concept</p>
    </section>`;
  }

  function practiceScreen() {
    const b = band();
    return `<section class="screen panel light-tag" data-screen="practice">
      ${topbar()}
      <div class="panel-body">
        <h2>Practice</h2>
        <div class="card">
          <h3>Today’s set</h3>
          <p class="muted">${b.unit}. Four short questions, then a reward.</p>
          <button class="btn btn-primary btn-block" data-act="lesson">Start practice</button>
        </div>
        <div class="card">
          <h3>Find your level</h3>
          <p class="muted">A playful three-question check so the path starts in the right place.</p>
          <button class="btn btn-ghost btn-block" data-act="place">Start the quiz</button>
        </div>
        <div class="card">
          <h3>Free try</h3>
          <p class="muted">One question, no plan and no account.</p>
          <button class="btn btn-ghost btn-block" data-act="free">Try a free question</button>
        </div>
      </div>
      ${nav("practice")}
    </section>`;
  }

  function badgesScreen() {
    return `<section class="screen panel light-tag" data-screen="badges">
      ${topbar()}
      <div class="panel-body">
        <h2>Badges</h2>
        <p class="muted">Collect these by learning, not by spending.</p>
        <div class="badge-grid">
          ${BADGES.map((badge) => {
            const earned = state.earned[badge.id];
            return `<div class="badge-tile ${earned ? "earned" : ""}"><div class="medal">${earned ? badge.icon : "·"}</div><strong>${badge.name}</strong></div>`;
          }).join("")}
        </div>
      </div>
      ${nav("badges")}
    </section>`;
  }

  function parentScreen(inApp) {
    const bars = SAMPLE.weeks
      .map((v) => `<i style="height:${v}%" title="${v}%"></i>`)
      .join("");
    return `<section class="screen parent light-tag" data-screen="${inApp ? "family" : "parent"}">
      <div class="parent-hero">
        ${inApp ? "" : `<button class="text-link" data-act="welcome">← Back</button>`}
        <h2>Family snapshot</h2>
        <p>A weekly view for a parent or guardian.</p>
      </div>
      <div class="parent-body">
        <div class="sample-banner">Sample data for this concept. These figures are not a real child’s results.</div>
        <div class="stat-grid">
          <div class="stat-card"><span class="muted">Minutes this week</span><b>${SAMPLE.minutes}</b></div>
          <div class="stat-card"><span class="muted">Accuracy</span><b>${SAMPLE.accuracy}%</b></div>
          <div class="stat-card"><span class="muted">Topics mastered</span><b>${SAMPLE.topics}</b></div>
          <div class="stat-card"><span class="muted">Streak</span><b>${SAMPLE.streak} days</b></div>
        </div>
        <div class="card">
          <h3>Accuracy, weeks 1–8</h3>
          <div class="bars">${bars}</div>
          <p class="muted">Sample trend, ending at 78%.</p>
        </div>
        <div class="card">
          <h3>Where to help</h3>
          <p>Sample note: fractions with unlike denominators took the most retries this week.</p>
        </div>
        <div class="card">
          <h3>Safety</h3>
          <ul class="safe-list">
            <li>No ads</li>
            <li>Privacy by default</li>
            <li>Under-13s use a parent-held account</li>
            <li>Leaderboards stay optional</li>
          </ul>
        </div>
        <div class="card">
          <h3>Plan on the live site today</h3>
          <p class="muted">The current homepage lists Basic Monthly at £9.99. This concept lets a child try a question before any payment.</p>
        </div>
        <p class="concept-inline">Redesign concept · not the live product</p>
        ${
          inApp
            ? ""
            : `<button class="btn btn-primary btn-block" data-act="start">Start a child’s adventure</button>`
        }
      </div>
      ${inApp ? nav("family") : ""}
      <p class="concept-tag">Redesign concept · not the live product</p>
    </section>`;
  }

  function render() {
    app.dataset.skin = state.band ? band().skin : "core";
    const view = {
      welcome,
      map: mapScreen,
      lesson: () => lessonScreen("lesson"),
      place: () => lessonScreen("place"),
      reward: rewardScreen,
      practice: practiceScreen,
      badges: badgesScreen,
      family: () => parentScreen(true),
      parent: () => parentScreen(false),
    }[state.screen];
    app.innerHTML = view();
    if (state.screen === "map") {
      const scroller = document.getElementById("map-scroll");
      if (scroller) scroller.scrollTop = 520;
    }
    if (state.screen === "reward") {
      if (!state.rewardBurst) {
        state.rewardBurst = true;
        animateXp();
        confetti();
      } else {
        const xpEl = document.getElementById("xp-count");
        if (xpEl) xpEl.textContent = "+" + (state.lessonXp || 40) + " XP";
      }
    }
  }

  app.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-act]");
    if (!btn) return;
    if (btn.dataset.act === "snap-close" && btn.classList.contains("sheet-back") && event.target.closest(".sheet")) return;
    const act = btn.dataset.act;
    beep("tap");

    if (act === "mute") {
      state.muted = !state.muted;
      render();
      return;
    }
    if (act === "band") {
      state.band = btn.dataset.band;
      state.toast = "";
      render();
      return;
    }
    if (act === "start") {
      if (!needBand()) return;
      startLesson("place");
      return;
    }
    if (act === "free") {
      if (!needBand()) return;
      startLesson("free");
      return;
    }
    if (act === "place") {
      if (!needBand()) return;
      startLesson("place");
      return;
    }
    if (act === "parent") {
      state.parentFrom = "welcome";
      go("parent");
      return;
    }
    if (act === "welcome") {
      go("welcome");
      return;
    }
    if (act === "nav") {
      const screen = btn.dataset.screen;
      if (screen !== "map" && !state.band) {
        go("welcome");
        return;
      }
      if (!state.band) state.band = "core";
      go(screen);
      return;
    }
    if (act === "node") {
      const kind = btn.dataset.kind;
      if (kind.includes("locked")) {
        state.toast = "Finish the glowing lesson first. Pi will unlock the next bend.";
        render();
        return;
      }
      if (kind === "current" || kind === "done") startLesson("lesson");
      return;
    }
    if (act === "lesson") {
      startLesson("lesson");
      return;
    }
    if (act === "leave-lesson") {
      if (state.mode === "free" || (state.screen === "place" && !state.placed)) go("welcome");
      else go("map");
      return;
    }
    if (act === "skip-place") {
      state.placed = true;
      go("map");
      return;
    }
    if (act === "pick") {
      if (state.checked === "ok") return;
      state.picked = btn.dataset.answer;
      if (state.checked === "no") state.checked = null;
      render();
      return;
    }
    if (act === "check") {
      checkAnswer();
      return;
    }
    if (act === "retry") {
      state.picked = null;
      state.checked = null;
      render();
      return;
    }
    if (act === "continue") {
      continueAfter();
      return;
    }
    if (act === "snap") {
      state.snapOpen = true;
      state.snapPhase = "idle";
      render();
      return;
    }
    if (act === "snap-scan") {
      state.snapPhase = "scan";
      state.usedSnap = true;
      render();
      setTimeout(() => {
        if (state.snapOpen) {
          state.snapPhase = "done";
          render();
        }
      }, 1100);
      return;
    }
    if (act === "snap-close") {
      state.snapOpen = false;
      render();
      return;
    }
    if (act === "reward-next") {
      if (!state.chestOpen) {
        state.chestOpen = true;
        state.earned.chest = true;
        confetti();
      }
      go("family");
      return;
    }
    if (act === "chest") {
      state.chestOpen = true;
      state.earned.chest = true;
      confetti();
      render();
    }
  });

  render();
})();
