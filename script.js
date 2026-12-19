/* =====================================================
   EDIT THIS PART: names and quiz questions
   ===================================================== */
const CONFIG = {
  herName: "My Love",      // her name, e.g. "Priya"
  yourName: "Your Name",   // your name, shown at the end of the letter
  wishMessage: "May every wish you made tonight come true. I love you.",

  // Change the questions and answers to your own memories.
  // "answer" is the index (starting from 0) of the correct option.
  quiz: [
    {
      q: "Where did we first meet?",
      options: ["College", "Through a friend", "Online", "At a party"],
      answer: 0
    },
    {
      q: "What is my favourite thing about you?",
      options: ["Your smile", "Your laugh", "Your kindness", "All of it"],
      answer: 3
    },
    {
      q: "What is our favourite thing to do together?",
      options: ["Long talks", "Late night walks", "Eating out", "Watching movies"],
      answer: 0
    },
    {
      q: "Who said I love you first?",
      options: ["Me", "You", "We said it together", "I forgot, but I mean it"],
      answer: 0
    },
    {
      q: "How much do I love you?",
      options: ["A lot", "More than a lot", "To the moon and back", "Beyond words"],
      answer: 3
    }
  ]
};

/* =====================================================
   Names
   ===================================================== */
document.querySelectorAll(".her-name").forEach(el => (el.textContent = CONFIG.herName));
document.querySelectorAll(".your-name").forEach(el => (el.textContent = CONFIG.yourName));
document.title = "Happy Birthday, " + CONFIG.herName;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =====================================================
   Twinkling fairy lights in the background
   ===================================================== */
(function twinkle() {
  const canvas = document.getElementById("twinkle");
  const ctx = canvas.getContext("2d");
  let dots = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.round((canvas.width * canvas.height) / 14000);
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.6,
      speed: Math.random() * 0.002 + 0.0008,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const d of dots) {
      const a = reduceMotion ? 0.6 : 0.25 + 0.75 * Math.abs(Math.sin(t * d.speed + d.phase));
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 217, 138," + a.toFixed(2) + ")";
      ctx.shadowColor = "rgba(255, 217, 138, 0.9)";
      ctx.shadowBlur = 8;
      ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(0); });
  resize();
  requestAnimationFrame(draw);
})();

/* =====================================================
   Confetti
   ===================================================== */
function confetti(duration = 3500) {
  if (reduceMotion) return;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const colors = ["#ffd98a", "#f4c2bb", "#d9587a", "#7fb77a", "#fff3ea"];
  const pieces = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    w: Math.random() * 8 + 5,
    h: Math.random() * 12 + 6,
    vy: Math.random() * 3 + 2,
    vx: Math.random() * 2 - 1,
    rot: Math.random() * Math.PI,
    vr: Math.random() * 0.2 - 0.1,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  const start = performance.now();

  (function frame(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (now - start < duration) requestAnimationFrame(frame);
    else canvas.remove();
  })(start);
}

/* =====================================================
   Wish: blow out the candles
   ===================================================== */
(function wish() {
  const cake = document.getElementById("cake");
  const msg = document.getElementById("wish-msg");

  function blow() {
    if (cake.classList.contains("out")) {
      cake.classList.remove("out");
      msg.textContent = "";
      return;
    }
    cake.classList.add("out");
    msg.textContent = CONFIG.wishMessage;
    confetti();
  }

  cake.addEventListener("click", blow);
  cake.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blow(); }
  });
})();

/* =====================================================
   Tabs
   ===================================================== */
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
  });
});

/* =====================================================
   Game 1: Match the hearts (memory)
   ===================================================== */
(function memoryGame() {
  const grid = document.getElementById("mem-grid");
  const movesEl = document.getElementById("mem-moves");
  const pairsEl = document.getElementById("mem-pairs");
  const msgEl = document.getElementById("mem-msg");
  const symbols = ["\u2764\uFE0F", "\uD83C\uDF82", "\uD83C\uDF39", "\uD83C\uDF81", "\uD83D\uDC8D", "\uD83E\uDDC1"];
  let first = null, lock = false, moves = 0, pairs = 0;

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function setup() {
    grid.innerHTML = "";
    first = null; lock = false; moves = 0; pairs = 0;
    movesEl.textContent = 0; pairsEl.textContent = 0; msgEl.textContent = "";
    shuffle([...symbols, ...symbols]).forEach(sym => {
      const card = document.createElement("button");
      card.className = "mem-card";
      card.dataset.sym = sym;
      card.setAttribute("aria-label", "Hidden card");
      card.addEventListener("click", () => flip(card));
      grid.appendChild(card);
    });
  }

  function reveal(card) {
    card.classList.add("flipped");
    card.textContent = card.dataset.sym;
    card.setAttribute("aria-label", "Card " + card.dataset.sym);
  }
  function hide(card) {
    card.classList.remove("flipped");
    card.textContent = "";
    card.setAttribute("aria-label", "Hidden card");
  }

  function flip(card) {
    if (lock || card === first || card.classList.contains("matched")) return;
    reveal(card);
    if (!first) { first = card; return; }

    moves++; movesEl.textContent = moves;
    if (first.dataset.sym === card.dataset.sym) {
      first.classList.add("matched"); card.classList.add("matched");
      first = null; pairs++; pairsEl.textContent = pairs;
      if (pairs === symbols.length) {
        msgEl.textContent = "You matched them all in " + moves + " moves. You always did have my heart.";
        confetti(2500);
      }
    } else {
      lock = true;
      const a = first; first = null;
      setTimeout(() => { hide(a); hide(card); lock = false; }, 800);
    }
  }

  document.getElementById("mem-reset").addEventListener("click", setup);
  setup();
})();

/* =====================================================
   Game 2: Catch the love (falling hearts)
   ===================================================== */
(function catchGame() {
  const area = document.getElementById("catch-area");
  const hint = document.getElementById("catch-hint");
  const scoreEl = document.getElementById("catch-score");
  const timeEl = document.getElementById("catch-time");
  const msgEl = document.getElementById("catch-msg");
  const startBtn = document.getElementById("catch-start");
  const items = ["\u2764\uFE0F", "\uD83D\uDC96", "\uD83D\uDC95", "\uD83C\uDF39", "\u2728"];
  const ROUND = 30;
  let score = 0, time = ROUND, spawnTimer = null, clockTimer = null, running = false;

  function spawn() {
    const el = document.createElement("button");
    el.className = "fall";
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.setAttribute("aria-label", "Catch");
    el.style.left = Math.random() * (area.clientWidth - 44) + "px";
    el.style.animationDuration = (2.6 + Math.random() * 2) + "s";
    const catchIt = e => {
      e.preventDefault();
      if (el.classList.contains("caught")) return;
      el.classList.add("caught");
      score++; scoreEl.textContent = score;
      setTimeout(() => el.remove(), 250);
    };
    el.addEventListener("pointerdown", catchIt);
    el.addEventListener("animationend", () => { if (!el.classList.contains("caught")) el.remove(); });
    area.appendChild(el);
  }

  function end() {
    running = false;
    clearInterval(spawnTimer); clearInterval(clockTimer);
    area.querySelectorAll(".fall").forEach(n => n.remove());
    hint.style.display = "grid";
    hint.textContent = "Time is up.";
    startBtn.textContent = "Play again";
    let line;
    if (score >= 30) line = score + " hearts! You caught more love than I can even give. (Okay, I can give more.)";
    else if (score >= 15) line = score + " hearts! Not bad. You already own the biggest one, mine.";
    else line = score + " hearts. That is fine, you do not need to catch them. They are all yours anyway.";
    msgEl.textContent = line;
    if (score >= 15) confetti(2500);
  }

  function start() {
    if (running) return;
    running = true;
    score = 0; time = ROUND;
    scoreEl.textContent = 0; timeEl.textContent = ROUND; msgEl.textContent = "";
    hint.style.display = "none";
    startBtn.textContent = "Playing...";
    spawn();
    spawnTimer = setInterval(spawn, 550);
    clockTimer = setInterval(() => {
      time--; timeEl.textContent = time;
      if (time <= 0) end();
    }, 1000);
  }

  startBtn.addEventListener("click", start);
})();

/* =====================================================
   Game 3: Us quiz
   ===================================================== */
(function quizGame() {
  const root = document.getElementById("quiz");
  const data = CONFIG.quiz;
  let i = 0, score = 0;

  function render() {
    if (i >= data.length) return result();
    const item = data[i];
    root.innerHTML = "";

    const prog = document.createElement("p");
    prog.className = "quiz-progress";
    prog.textContent = "Question " + (i + 1) + " of " + data.length;

    const q = document.createElement("h3");
    q.className = "quiz-q";
    q.textContent = item.q;

    const feedback = document.createElement("p");
    feedback.className = "quiz-feedback";
    feedback.setAttribute("aria-live", "polite");

    root.append(prog, q);

    item.options.forEach((text, idx) => {
      const b = document.createElement("button");
      b.className = "quiz-opt";
      b.textContent = text;
      b.addEventListener("click", () => {
        const all = root.querySelectorAll(".quiz-opt");
        all.forEach(o => (o.disabled = true));
        if (idx === item.answer) {
          b.classList.add("right"); score++;
          feedback.textContent = "Yes! You know us so well.";
        } else {
          b.classList.add("wrong");
          all[item.answer].classList.add("right");
          feedback.textContent = "Close, but my heart still gives you full marks.";
        }
        next.hidden = false;
      });
      root.appendChild(b);
    });

    const next = document.createElement("button");
    next.className = "btn small";
    next.textContent = i === data.length - 1 ? "See my result" : "Next question";
    next.hidden = true;
    next.addEventListener("click", () => { i++; render(); });

    root.append(feedback, next);
  }

  function result() {
    root.innerHTML = "";
    const box = document.createElement("div");
    box.className = "quiz-result";
    box.innerHTML =
      "<h3>You scored " + score + " / " + data.length + "</h3>" +
      "<p>No matter the score, you win. You are my favourite person, today and every day. Happy Birthday, " +
      CONFIG.herName.replace(/[<>&]/g, "") + ".</p>";
    const again = document.createElement("button");
    again.className = "btn small";
    again.textContent = "Play again";
    again.addEventListener("click", () => { i = 0; score = 0; render(); });
    box.appendChild(again);
    root.appendChild(box);
    confetti(3000);
  }

  render();
})();
