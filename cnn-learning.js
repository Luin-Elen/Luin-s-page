/* ==========================================================
   关于 CNN 的学习探索 · cnn-learning.js
   1. 生成背景几何轮廓图形（多种类型，重复出现）
   2. 区块滚动渐显
   ========================================================== */

(function initGeoBackground() {
  const host = document.querySelector(".geo-bg");
  if (!host) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const W = 1600;
  const H = 1100;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  function el(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach((k) => node.setAttribute(k, attrs[k]));
    return node;
  }

  /* ---------- 各类形状构造器 ---------- */
  function circle(s) {
    return el("circle", { cx: 0, cy: 0, r: s });
  }

  function triangle(s) {
    const h = s * 1.732;
    return el("polygon", {
      points: "0," + (-h * 0.62) + " " + (s * 0.94) + "," + (h * 0.38) +
              " " + (-s * 0.94) + "," + (h * 0.38),
    });
  }

  function hexagon(s) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      pts.push((Math.cos(a) * s).toFixed(2) + "," + (Math.sin(a) * s).toFixed(2));
    }
    return el("polygon", { points: pts.join(" ") });
  }

  function diamond(s) {
    return el("polygon", {
      points: "0," + (-s) + " " + s + ",0 0," + s + " " + (-s) + ",0",
    });
  }

  function square(s) {
    return el("rect", {
      x: -s / 2, y: -s / 2, width: s, height: s, rx: s * 0.08,
    });
  }

  function cross(s) {
    const t = s * 0.3;
    const p = [
      [-t, -s], [t, -s], [t, -t], [s, -t], [s, t], [t, t],
      [t, s], [-t, s], [-t, t], [-s, t], [-s, -t], [-t, -t],
    ];
    return el("polygon", {
      points: p.map((q) => q[0].toFixed(2) + "," + q[1].toFixed(2)).join(" "),
    });
  }

  function arc(s) {
    return el("path", {
      d: "M " + (-s) + ",0 A " + s + "," + s + " 0 0 1 " + s + ",0",
    });
  }

  function grid(s) {
    const g = el("g", {});
    const step = s / 2;
    for (let i = -2; i <= 2; i++) {
      const v = (i * step).toFixed(2);
      g.appendChild(el("line", { x1: v, y1: -s, x2: v, y2: s }));
      g.appendChild(el("line", { x1: -s, y1: v, x2: s, y2: v }));
    }
    return g;
  }

  /* ---------- 形状清单：类型多样，同类型重复多次 ---------- */
  const items = [
    // 圆
    { make: circle, s: 150, x: 170, y: 220, rot: 0, o: 1, d: 26, dx: 18, dy: -14 },
    { make: circle, s: 62, x: 690, y: 130, rot: 0, o: 1, d: 19, dx: -12, dy: 16 },
    { make: circle, s: 108, x: 1400, y: 330, rot: 0, o: 1, d: 31, dx: 14, dy: 12 },
    { make: circle, s: 44, x: 380, y: 880, rot: 0, o: 1, d: 22, dx: -16, dy: -10 },
    { make: circle, s: 190, x: 1060, y: 840, rot: 0, o: 1, d: 34, dx: 20, dy: -16 },

    // 三角
    { make: triangle, s: 96, x: 470, y: 250, rot: 14, o: 1, d: 24, dx: -14, dy: 18 },
    { make: triangle, s: 58, x: 1180, y: 150, rot: -22, o: 1, d: 20, dx: 12, dy: 14 },
    { make: triangle, s: 140, x: 810, y: 560, rot: 8, o: 1, d: 29, dx: -18, dy: -12 },
    { make: triangle, s: 66, x: 210, y: 640, rot: 34, o: 1, d: 21, dx: 10, dy: 16 },

    // 六边形
    { make: hexagon, s: 104, x: 1290, y: 620, rot: 0, o: 1, d: 27, dx: 16, dy: -14 },
    { make: hexagon, s: 54, x: 560, y: 740, rot: 18, o: 1, d: 23, dx: -12, dy: 12 },
    { make: hexagon, s: 78, x: 1520, y: 950, rot: -10, o: 1, d: 30, dx: 14, dy: -10 },

    // 菱形
    { make: diamond, s: 76, x: 930, y: 250, rot: 0, o: 1, d: 25, dx: 12, dy: 14 },
    { make: diamond, s: 42, x: 80, y: 460, rot: 0, o: 1, d: 18, dx: -10, dy: -14 },
    { make: diamond, s: 108, x: 640, y: 980, rot: 0, o: 1, d: 32, dx: 18, dy: -12 },

    // 方形
    { make: square, s: 120, x: 330, y: 430, rot: 22, o: 1, d: 28, dx: -14, dy: 14 },
    { make: square, s: 58, x: 1480, y: 180, rot: -14, o: 1, d: 21, dx: 12, dy: 12 },
    { make: square, s: 92, x: 1000, y: 480, rot: 8, o: 1, d: 26, dx: -16, dy: -16 },

    // 十字
    { make: cross, s: 66, x: 780, y: 360, rot: 0, o: 1, d: 23, dx: 12, dy: -12 },
    { make: cross, s: 40, x: 1230, y: 900, rot: 45, o: 1, d: 19, dx: -10, dy: 12 },
    { make: cross, s: 88, x: 120, y: 1000, rot: 12, o: 1, d: 31, dx: 14, dy: -14 },

    // 弧形
    { make: arc, s: 130, x: 1520, y: 520, rot: -32, o: 1, d: 27, dx: -12, dy: 16 },
    { make: arc, s: 70, x: 430, y: 120, rot: 26, o: 1, d: 20, dx: 12, dy: -12 },
    { make: arc, s: 96, x: 860, y: 760, rot: 150, o: 1, d: 29, dx: -16, dy: 12 },

    // 网格
    { make: grid, s: 110, x: 1150, y: 420, rot: 0, o: 1, d: 34, dx: 12, dy: 12 },
    { make: grid, s: 66, x: 250, y: 300, rot: 0, o: 1, d: 24, dx: -12, dy: -12 },
    { make: grid, s: 84, x: 700, y: 900, rot: 0, o: 1, d: 30, dx: 14, dy: -12 },
  ];

  items.forEach((it, i) => {
    // 外层 g 负责定位与静态旋转，内层图形单独做漂移动画
    const wrap = el("g", {
      transform: "translate(" + it.x + " " + it.y + ") rotate(" + it.rot + ")",
    });

    const shape = it.make(it.s);
    shape.classList.add("geo-shape");
    if (i % 3 === 1) shape.classList.add("geo-shape--thin");

    shape.style.setProperty("--dur", it.d + "s");
    shape.style.setProperty("--delay", (-i * 0.7).toFixed(1) + "s");
    shape.style.setProperty("--dx", it.dx + "px");
    shape.style.setProperty("--dy", it.dy + "px");

    wrap.appendChild(shape);
    svg.appendChild(wrap);
  });

  host.appendChild(svg);
})();

/* ---------- 区块滚动渐显 ---------- */
(function initReveal() {
  const sections = document.querySelectorAll(".cnn-section");
  if (!sections.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  document.body.classList.add("js-reveal");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  sections.forEach((s) => io.observe(s));
})();

/* ---------- 作品版本迭代：左右翻页 ---------- */
(function initVersionCarousel() {
  const carousel = document.getElementById("version-carousel");
  const track = document.getElementById("version-track");
  const dotsBox = document.getElementById("version-dots");
  if (!carousel || !track) return;

  const cards = track.querySelectorAll(".version-card");
  const total = cards.length;
  if (total === 0) return;

  const btnPrev = carousel.querySelector(".version-nav-prev");
  const btnNext = carousel.querySelector(".version-nav-next");

  let current = 0;

  // 页码圆点按卡片数量自动生成，可点击跳转
  for (let i = 0; i < total; i++) {
    const d = document.createElement("button");
    d.type = "button";
    d.className = "dot" + (i === 0 ? " active" : "");
    d.setAttribute("aria-label", "第 " + (i + 1) + " 版");
    d.addEventListener("click", (e) => {
      e.stopPropagation();
      goTo(i);
    });
    dotsBox.appendChild(d);
  }
  const dots = dotsBox.querySelectorAll(".dot");

  function goTo(idx) {
    // 循环翻页：到尾后再向右回到第 0 页，反之亦然
    if (idx < 0) idx = total - 1;
    if (idx > total - 1) idx = 0;
    current = idx;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  btnPrev.addEventListener("click", () => goTo(current - 1));
  btnNext.addEventListener("click", () => goTo(current + 1));

  carousel.setAttribute("tabindex", "0");
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  goTo(0);
})();
