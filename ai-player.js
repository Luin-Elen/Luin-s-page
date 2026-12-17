/* ============================================================
 * 征戮 · 双意识体 AI 玩家（自动生成，不要手改）
 *   潜意识：brain/sub.js（29→32→9，输出危急度 c、习惯向量 h、动作倾向）
 *   主意识：brain/main.js（每 0.2s 算 P 与 C，给意图、应激参数包、否决权）
 *   融合层：brain/fuse.js（w主(c)+w潜(c)=1）
 * 生成脚本：_build_ai_player.js
 * ============================================================ */
(function () {
  "use strict";
  if (typeof window === "undefined") return;

  var __defs = {};
  var __cache = {};
  function req(name) {
    if (name && name.indexOf("./") === 0) name = "brain/" + name.slice(2);
    // 相对路径归一（sub.js 里写的是 ./mlp.js）
    if (__cache[name]) return __cache[name].exports;
    var m = { exports: {} };
    __cache[name] = m;
    __defs[name](m, m.exports, req);
    return m.exports;
  }
__defs["brain/mlp.js"] = function (module, exports, require) {
/* ============================================================
 * brain/mlp.js —— 一个不依赖任何框架的小网络（前向 + 进化策略用的参数打包）
 *   - 只为"能在 node 里跑、能被迭代"而写，不追求训练速度
 *   - 激活：tanh / sigmoid / 线性，按层指定
 * ============================================================ */
"use strict";

class MLP {
  constructor(sizes, acts, seed) {
    this.sizes = sizes.slice();
    this.acts = acts.slice();
    this.layers = [];
    let a = (seed || 1) >>> 0;
    this.rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
    for (let i = 0; i < sizes.length - 1; i++) {
      const nin = sizes[i], nout = sizes[i + 1];
      const scale = Math.sqrt(2 / nin);
      const W = new Float32Array(nout * nin);
      const b = new Float32Array(nout);
      for (let k = 0; k < W.length; k++) W[k] = (this.rnd() * 2 - 1) * scale;
      for (let k = 0; k < b.length; k++) b[k] = 0;
      this.layers.push({ W, b, nin, nout, act: this.acts[i] || "tanh" });
    }
    this.nParams = this.layers.reduce((s, L) => s + L.W.length + L.b.length, 0);
  }

  forward(x) {
    let v = x;
    for (const L of this.layers) {
      const out = new Float32Array(L.nout);
      for (let o = 0; o < L.nout; o++) {
        let s = L.b[o];
        const base = o * L.nin;
        for (let i = 0; i < L.nin; i++) s += L.W[base + i] * v[i];
        out[o] = activate(s, L.act);
      }
      v = out;
    }
    return v;
  }

  /* 前向并保留中间激活（训练用） */
  forwardStored(x) {
    const acts = [x];
    let v = x;
    for (const L of this.layers) {
      const out = new Float32Array(L.nout);
      for (let o = 0; o < L.nout; o++) {
        let s = L.b[o];
        const base = o * L.nin;
        for (let i = 0; i < L.nin; i++) s += L.W[base + i] * v[i];
        out[o] = activate(s, L.act);
      }
      acts.push(out);
      v = out;
    }
    return acts;
  }

  /* 反向传播：gradOut 对输出层的 dL/dz（已经乘过激活导数） */
  backward(acts, gradOut, lr) {
    let g = gradOut;
    for (let li = this.layers.length - 1; li >= 0; li--) {
      const L = this.layers[li];
      const inp = acts[li];
      const gIn = new Float32Array(L.nin);
      for (let o = 0; o < L.nout; o++) {
        const go = g[o];
        if (!go) continue;
        const base = o * L.nin;
        for (let i = 0; i < L.nin; i++) {
          gIn[i] += go * L.W[base + i];
          L.W[base + i] -= lr * go * inp[i];
        }
        L.b[o] -= lr * go;
      }
      if (li > 0) {
        // 穿过上一层的激活导数
        const prev = acts[li];
        const prevLayer = this.layers[li - 1];
        const gPrev = new Float32Array(prev.length);
        for (let i = 0; i < prev.length; i++) {
          gPrev[i] = gIn[i] * dActivate(prev[i], prevLayer.act);
        }
        g = gPrev;
      }
    }
  }

  /* 参数打包/解包：进化策略用 */
  toVector() {
    const v = new Float64Array(this.nParams);
    let k = 0;
    for (const L of this.layers) {
      for (let i = 0; i < L.W.length; i++) v[k++] = L.W[i];
      for (let i = 0; i < L.b.length; i++) v[k++] = L.b[i];
    }
    return v;
  }
  fromVector(v) {
    let k = 0;
    for (const L of this.layers) {
      for (let i = 0; i < L.W.length; i++) L.W[i] = v[k++];
      for (let i = 0; i < L.b.length; i++) L.b[i] = v[k++];
    }
  }
  clone() {
    const m = new MLP(this.sizes, this.acts, 1);
    m.fromVector(this.toVector());
    return m;
  }
}

function activate(s, kind) {
  if (kind === "tanh") return Math.tanh(s);
  if (kind === "sigmoid") return 1 / (1 + Math.exp(-s));
  return s;
}

function dActivate(a, kind) {
  if (kind === "tanh") return 1 - a * a;
  if (kind === "sigmoid") return a * (1 - a);
  return 1;
}

module.exports = { MLP };

};
__defs["brain/ctx.js"] = function (module, exports, require) {
﻿/* ============================================================
 * brain/ctx.js —— 共用的情境编码器
 *   把一份快照压成固定长度的特征向量，两套网络吃同一份。
 *   只做"翻译"，不做判断；所有量都归一到能进网络的尺度。
 * ============================================================ */
"use strict";

const N_BALL_KINDS = 8;   // 与 stub / 征戮里球的编号空间对齐（超出范围按取模）
const FEATURE_NAMES = [
  "hpRatio", "shieldRatio",
  "enemyNearCount", "enemyNearDist", "enemyNearDx", "enemyNearDy", "encircle",
  "bulletNearTTI", "bulletNearLateral", "bulletCount",
  "wallMin", "wallL", "wallR", "wallT", "wallB",
  "ballDist", "ballDx", "ballDy",
  ...Array.from({ length: N_BALL_KINDS }, (_, i) => "ballId" + i),
  "wave"
];

const N_FEATURES = FEATURE_NAMES.length;   // 29

function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

function encode(s) {
  const f = new Float32Array(N_FEATURES);
  const p = s.player || { x: 0, y: 0, hp: 0, maxHp: 1, r: 14 };
  const W = (s.view && s.view.w) || 1200;
  const H = (s.view && s.view.h) || 800;

  f[0] = p.hp / Math.max(1, p.maxHp);
  f[1] = clamp((p.shield || 0) / 50, 0, 1.5);

  // 敌人
  const es = s.enemies || [];
  let near = null, nd = 1e9, close = 0;
  let ex = 0, ey = 0;
  for (const e of es) {
    const dx = e.x - p.x, dy = e.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d < 320) close++;
    if (d < nd) { nd = d; near = e; }
    // 围角：距离越近、方向越分散，越大
    if (d > 1) { const w = clamp(1 - d / 700, 0, 1); ex += dx / d * w; ey += dy / d * w; }
  }
  f[2] = clamp(close / 8, 0, 2);
  f[3] = clamp((near ? nd : 900) / 800, 0, 2);
  f[4] = near ? clamp((near.x - p.x) / 400, -1.5, 1.5) : 0;
  f[5] = near ? clamp((near.y - p.y) / 400, -1.5, 1.5) : 0;
  f[6] = clamp(Math.hypot(ex, ey), 0, 2);

  // 弹道：最近的那颗，算撞击时间与横向偏移
  const bs = s.enemyBullets || [];
  let tti = 1e9, lat = 0;
  for (const b of bs) {
    const rx = p.x - b.x, ry = p.y - b.y;
    const vv = b.vx * b.vx + b.vy * b.vy;
    if (vv < 1e-6) continue;
    const t = (rx * b.vx + ry * b.vy) / vv;      // 最近点时间
    if (t < 0 || t > 2) continue;
    const cx = b.x + b.vx * t, cy = b.y + b.vy * t;
    const miss = Math.hypot(p.x - cx, p.y - cy);
    if (miss > 120) continue;                    // 不会撞上
    if (t < tti) { tti = t; lat = miss; }
  }
  f[7] = clamp(tti === 1e9 ? 2 : tti, 0, 2);
  f[8] = clamp(lat / 200, 0, 1);
  f[9] = clamp(bs.length / 40, 0, 2);

  // 墙距：贴边不安全（可位移空间是安全指标）
  const wl = p.x, wr = W - p.x, wt = p.y, wb = H - p.y;
  // 墙距按"场地半短边"归一：中心=1、贴墙=0，场地 2400 与 9000 同分布
  const half = Math.max(400, Math.min(W, H) / 2);
  f[10] = clamp(Math.min(wl, wr, wt, wb) / half, 0, 1.5);
  f[11] = clamp(wl / half, 0, 2); f[12] = clamp(wr / half, 0, 2);
  f[13] = clamp(wt / half, 0, 2); f[14] = clamp(wb / half, 0, 2);

  // 球：只带编号与位置，不带"它有什么用"——效果由训练学
  const balls = s.balls || [];
  let bn = null, bd = 1e9;
  for (const b of balls) {
    const d = Math.hypot(b.x - p.x, b.y - p.y);
    if (d < bd) { bd = d; bn = b; }
  }
  f[15] = clamp((bn ? bd : 900) / 800, 0, 2);
  f[16] = bn ? clamp((bn.x - p.x) / 800, -1.5, 1.5) : 0;
  f[17] = bn ? clamp((bn.y - p.y) / 800, -1.5, 1.5) : 0;
  if (bn) {
    const k = ((bn.id % N_BALL_KINDS) + N_BALL_KINDS) % N_BALL_KINDS;
    f[18 + k] = 1;
  }
  f[26] = clamp((s.wave || 0) / 12, 0, 2);

  return f;
}

module.exports = { encode, FEATURE_NAMES, N_FEATURES, N_BALL_KINDS };


};
__defs["brain/sub.js"] = function (module, exports, require) {
/* ============================================================
 * brain/sub.js —— 潜意识（第一层）
 *
 * 定位（按少苏的说法）：
 *   - 基本行为的后台运行场所，是个性的地基，替主意识分担基础工作；
 *   - 每帧都跑（60Hz），只做"快而浅"的判断；
 *   - 输出：危急度 c、习惯向量 h（6 维）、应激动作倾向 move；
 *   - 收到主意识下发的"应激参数包"（profile）后，按新偏置执行，
 *     而不是每一步都被主意识盯着。
 * ============================================================ */
"use strict";

const { MLP } = require("./mlp.js");
const { encode, N_FEATURES } = require("./ctx.js");

const H_DIM = 6;

class Sub {
  constructor(seed) {
    this.net = new MLP([N_FEATURES, 32, 1 + H_DIM + 2], ["tanh", "tanh"], seed || 7);
    this.last = null;
  }

  toVector() { return this.net.toVector(); }
  fromVector(v) { this.net.fromVector(v); return this; }
  toJSON() { return { w: Array.from(this.net.toVector()) }; }
  /* 权重长度必须与当前网络一致；长度不符直接跳过（旧格式会把参数写成 undefined） */
  loadJSON(o) {
    if (o && o.w && o.w.length === this.net.toVector().length) this.net.fromVector(Float64Array.from(o.w));
    return this;
  }

  /* profile: { keepDist, dodgeBias, fireBias, edgeBias, ballGreed } 都可为空 */
  step(snapshot, profile) {
    const x = encode(snapshot);
    this.lastX = x;            // 训练器要用同一份特征做策略梯度
    const y = this.net.forward(x);
    const p = snapshot.player;
    const pr = profile || {};

    let c = sigmoid(y[0]);
    const h = Array.from(y.slice(1, 1 + H_DIM));
    let mx = y[1 + H_DIM], my = y[2 + H_DIM];

    // 参数包对"应激"的塑形（不是逐帧指挥）：只改偏置，不改结构
    const keep = pr.keepDist != null ? pr.keepDist : 0;
    const dodge = pr.dodgeBias != null ? pr.dodgeBias : 0;
    const edge = pr.edgeBias != null ? pr.edgeBias : 0;

    const near = nearestEnemy(snapshot);
    if (near) {
      const dx = near.x - p.x, dy = near.y - p.y;
      const d = Math.hypot(dx, dy) || 1;
      const want = 300 + keep * 200;            // 想保持的距离
      mx += (dx / d) * ((d - want) / 400) * 0.8;
      my += (dy / d) * ((d - want) / 400) * 0.8;
    }

    // 弹道侧闪（参数包调其倾向）
    // 12/10：把玩家自己的速度算进“相对运动”，并按最近点的反方向侧闪——
    // 否则径直后退会迎着弹道走，速度越快越糟。
    const threat = nearestThreat(snapshot);
    if (threat) {
      let dx = threat.px - threat.cx, dy = threat.py - threat.cy;
      let L = Math.hypot(dx, dy);
      const rv = Math.hypot(threat.rvx, threat.rvy);
      if (L < 1e-3 && rv > 1e-6) {
        // 正中：沿相对速度的垂直方向侧闪；优先顺着现有侧向速度，避免左右犹豫
        dx = -threat.rvy / rv; dy = threat.rvx / rv;
        if ((p.vx || 0) * dx + (p.vy || 0) * dy < 0) { dx = -dx; dy = -dy; }
        L = 1;
      }
      const w = (0.8 + dodge) * clamp(1 - threat.t / 0.9, 0, 1);
      mx += (dx / L) * w; my += (dy / L) * w;
    }

    // 贴边回避（可位移空间）
    const W = snapshot.view.w, H = snapshot.view.h, m = 120;
    if (p.x < m) mx += (0.5 + edge);
    if (p.x > W - m) mx -= (0.5 + edge);
    if (p.y < m) my += (0.5 + edge);
    if (p.y > H - m) my -= (0.5 + edge);

    // 危急度也吃参数包：越贴身，c 越高
    c = clamp01(c + (threat ? 0.35 * clamp(1 - threat.t / 0.6, 0, 1) : 0));
    if (p.hp / p.maxHp < 0.35) c = clamp01(c + 0.15);

    const L = Math.hypot(mx, my) || 1;
    const out = { c, h, move: { x: mx / L, y: my / L }, raw: y };
    this.last = out;
    return out;
  }
}

function nearestEnemy(s) {
  const p = s.player; let best = null, bd = 1e9;
  for (const e of s.enemies || []) {
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}

function nearestThreat(s) {
  const p = s.player;
  if (!p) return null;
  const pvx = p.vx || 0, pvy = p.vy || 0;
  let best = null, bt = 1e9;
  for (const b of s.enemyBullets || []) {
    const rx = b.x - p.x, ry = b.y - p.y;       // 以“自己”为原点看子弹
    const rvx = b.vx - pvx, rvy = b.vy - pvy;   // 相对速度：把自己在动算进去
    const vv = rvx * rvx + rvy * rvy;
    if (vv < 1e-6) continue;
    const t = -(rx * rvx + ry * rvy) / vv;      // 相对最近点时间（未来）
    if (t < 0 || t > 1.2) continue;
    const cx = b.x + b.vx * t, cy = b.y + b.vy * t;
    const px = p.x + pvx * t, py = p.y + pvy * t;
    const miss = Math.hypot(px - cx, py - cy);
    if (miss > 90) continue;
    if (t < bt) { bt = t; best = { t, x: b.x, y: b.y, vx: b.vx, vy: b.vy, cx, cy, px, py, miss, rvx, rvy }; }
  }
  return best;
}

function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }
function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

module.exports = { Sub, H_DIM };

};
__defs["brain/main.js"] = function (module, exports, require) {
/* ============================================================
 * brain/main.js —— 主意识（第二层）
 *
 * 按少苏的定义，主意识只算两个值：
 *   P（存活概率）：由自己的基础数值 + 敌人数量与数值 + 自己之前的表现
 *                 （躲避、清怪效率、剩余生命）算出；目标是"活过尽可能多的波次"，
 *                 所以 P 解释为"照这样打下去，接下来几波的存活期望"。
 *   C（危急值）：对每个候选动作做短时前滚，"如果我去这么做，下一秒局面多危险"。
 *
 * 它不逐帧指挥：每 0.2s 决策一次，给潜意识和融合层三样东西——
 *   goal（这 0.2–5 秒的意图：逼近/拉开/拿球/换血/等缝）
 *   profile（应激参数包：keepDist / dodgeBias / fireBias / edgeBias / ballGreed）
 *   veto（是否否决潜意识这一步的应激动作，以及替代方向）
 *
 * 所有系数都是可训练参数（本文件先用初值，训练在第 3 步）。
 * ============================================================ */
"use strict";

const { encode } = require("./ctx.js");

const CANDIDATES = [
  { name: "N", x: 0, y: -1 }, { name: "S", x: 0, y: 1 },
  { name: "E", x: 1, y: 0 }, { name: "W", x: -1, y: 0 },
  { name: "NE", x: 0.707, y: -0.707 }, { name: "SE", x: 0.707, y: 0.707 },
  { name: "SW", x: -0.707, y: 0.707 }, { name: "NW", x: -0.707, y: -0.707 }
];

class Main {
  constructor(seed) {
    this.seed = seed || 11;
    // P 的系数：[hpRatio, shield, 敌人最近距离, 敌人数, 弹数, 墙距, 波次, 受伤率, 清怪效率, 存活时间]
    this.wP = new Float32Array([1.1, 0.25, 0.55, -0.35, -0.18, 0.28, -0.22, -0.9, 0.3, 0.12]);
    this.bP = -0.15;
    // C 的系数：[预期伤害, 接触风险, 空间压缩, 血线]
    this.wC = new Float32Array([1.4, 0.9, 0.7, 1.1]);
    this.bC = -0.35;
    // 球的长期价值（按编号，训练后长出来；初始全 0 = 不预设效果）
    this.ballVal = new Float32Array(Main.BALL_PRIOR || [0,0,0,0,0,0,0,0]);
    // 融合曲线五个结点处"潜意识权重"（c=0, 0.3, 0.4, 0.8, 1），可训练
    this.knots = new Float32Array([0, 0.15, 0.05, 0.30, 0.80]);
    // 历史表现
    this.stat = { dmgRate: 0, killsRate: 0, survived: 0, lastHp: 1, threats: 0, hits: 0 };
    this.lastPlan = null;
  }

  /* 参数打包：wP(10) + bP + wC(4) + bC + ballVal(8) + knots(5) */
  toVector() {
    const v = [];
    for (let i = 0; i < 10; i++) v.push(this.wP[i]);
    v.push(this.bP);
    for (let i = 0; i < 4; i++) v.push(this.wC[i]);
    v.push(this.bC);
    for (let i = 0; i < 8; i++) v.push(this.ballVal[i]);
    for (let i = 0; i < 5; i++) v.push(this.knots[i]);
    return Float64Array.from(v);
  }
  fromVector(v) {
    let k = 0;
    for (let i = 0; i < 10; i++) this.wP[i] = v[k++];
    this.bP = v[k++];
    for (let i = 0; i < 4; i++) this.wC[i] = v[k++];
    this.bC = v[k++];
    for (let i = 0; i < 8; i++) this.ballVal[i] = v[k++];
    for (let i = 0; i < 5; i++) {
      const x = v[k++];
      if (typeof x === "number" && isFinite(x)) this.knots[i] = Math.max(0, Math.min(0.95, x));
    }
    return this;
  }
  toJSON() { return { w: Array.from(this.toVector()) }; }
  /* 长度不符跳过：老格式（24 项）缺 ballVal/knots，硬读会写入 undefined → NaN */
  loadJSON(o) {
    if (o && o.w && o.w.length === this.toVector().length) this.fromVector(Float64Array.from(o.w));
    return this;
  }

  observe(snapshot, dt) {
    const p = snapshot.player;
    const hp = p.hp / p.maxHp;
    const drop = Math.max(0, this.stat.lastHp - hp);
    this.stat.dmgRate = this.stat.dmgRate * 0.98 + drop * 0.02;
    this.stat.lastHp = hp;
    this.stat.survived += dt || 0;
  }

  /* ---------- P：存活概率 ---------- */
  /* P 的 10 维特征，单独抽出来供训练复用（标签用"折现的未来推进量"） */
  features(snapshot) {
    const p = snapshot.player;
    const es = snapshot.enemies || [];
    let nd = 1e9;
    for (const e of es) nd = Math.min(nd, Math.hypot(e.x - p.x, e.y - p.y));
    const W = snapshot.view.w, H = snapshot.view.h;
    const wall = Math.min(p.x, W - p.x, p.y, H - p.y);
    return [
      p.hp / p.maxHp,
      Math.min(1, (p.shield || 0) / 40),
      clamp01(1 - nd / 700),
      clamp01(es.length / 8),
      clamp01((snapshot.enemyBullets || []).length / 12),
      clamp01(wall / 400),
      clamp01((snapshot.wave || 0) / 12),
      -Math.min(1, this.stat.dmgRate * 20),
      clamp01(this.stat.killsRate / 6),
      clamp01(this.stat.survived / 120)
    ];
  }

  P(snapshot) {
    const x = this.features(snapshot);
    let s = this.bP;
    for (let i = 0; i < x.length; i++) s += this.wP[i] * x[i];
    return sigmoid(s);
  }

  /* ---------- C：某个方向走 0.8 秒的危急值 ---------- */
  C(snapshot, dir) {
    const p = snapshot.player;
    const speed = 300, dt = 0.05, T = 0.8;
    let px = p.x, py = p.y;
    let dmg = 0, contact = 0, minWall = 1e9;
    const hitR = p.r + 9;
    for (let t = 0; t < T; t += dt) {
      px = clamp(px + dir.x * speed * dt, p.r, snapshot.view.w - p.r);
      py = clamp(py + dir.y * speed * dt, p.r, snapshot.view.h - p.r);
      minWall = Math.min(minWall, px, py, snapshot.view.w - px, snapshot.view.h - py);

      for (const b of snapshot.enemyBullets) {
        const bx = b.x + b.vx * t, by = b.y + b.vy * t;
        if (Math.hypot(bx - px, by - py) < hitR) dmg += 10 * (1 - t / T) * 0.5;
      }
      for (const e of snapshot.enemies) {
        const ex = e.x + e.vx * t, ey = e.y + e.vy * t;
        const d = Math.hypot(ex - px, ey - py);
        if (d < e.r + p.r + 6) contact += (1 - t / T) * 0.4;
      }
    }
    const spaceLoss = clamp01(1 - minWall / 300);
    const lowHp = clamp01(1 - p.hp / p.maxHp);
    const raw = this.wC[0] * dmg + this.wC[1] * contact + this.wC[2] * spaceLoss + this.wC[3] * lowHp + this.bC;
    return sigmoid(raw);
  }

  /* ---------- 每 0.2 秒一次决策 ---------- */
  plan(snapshot, subOut) {
    const p = snapshot.player;
    const P0 = this.P(snapshot);
    const near = nearestEnemy(snapshot);
    const balls = snapshot.balls || [];

    const cands = [];
    for (const c of CANDIDATES) cands.push({ name: c.name, x: c.x, y: c.y });
    if (near) {
      const dx = p.x - near.x, dy = p.y - near.y;
      const L = Math.hypot(dx, dy) || 1;
      cands.push({ name: "away", x: dx / L, y: dy / L });
      cands.push({ name: "toward", x: -dx / L, y: -dy / L });
    }
    for (const b of balls) {
      const dx = b.x - p.x, dy = b.y - p.y;
      const L = Math.hypot(dx, dy) || 1;
      cands.push({ name: "ball" + b.id, x: dx / L, y: dy / L, ball: b });
    }

    let best = null;
    for (const c of cands) {
      const Cc = this.C(snapshot, c);
      const Pc = Math.max(0, P0 * (1 - 0.55 * Cc));
      let ballBonus = 0;
      if (c.ball) ballBonus = 0.18 * this.ballVal[c.ball.id % 8] * clamp01(1 - Math.hypot(c.ball.x - p.x, c.ball.y - p.y) / 700);
      const score = 0.40 * Pc + 0.60 * (1 - Cc) + ballBonus;
      if (!best || score > best.score) best = { dir: c, C: Cc, score, P: Pc };
    }

    const Csub = subOut ? this.C(snapshot, normalize(subOut.move)) : 1;
    const veto = !!(subOut && (Csub - best.C > 0.10 || best.score - (0.55 * P0 * (1 - 0.55 * Csub) + 0.45 * (1 - Csub)) > 0.06));

    // 应激参数包：由 P、C 决定（系数可训练）
    const profile = {
      keepDist: clamp(1.3 - 1.8 * P0 + 0.7 * best.C, -1, 1.5),
      dodgeBias: clamp(1.4 * best.C - 0.5 * P0, -0.5, 1.5),
      fireBias: clamp(1.5 * P0 - 0.7 * best.C, -0.5, 1.2),
      edgeBias: clamp(1.1 - 1.2 * P0 + 0.5 * best.C, -0.3, 1.2),
      ballGreed: clamp(0.8 * best.score - 0.4, -1, 1)
    };

    const goal = best.dir.ball ? "拿球" : (profile.keepDist > 0.6 ? "拉开" : (profile.fireBias > 0.8 ? "压上" : "稳住"));

    this.lastPlan = { P: P0, C: best.C, profile, veto, goal, dir: best.dir, knots: Array.from(this.knots) };
    return this.lastPlan;
  }
}

function nearestEnemy(s) {
  const p = s.player; let best = null, bd = 1e9;
  for (const e of s.enemies || []) {
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function normalize(v) {
  const L = Math.hypot(v.x, v.y) || 1;
  return { x: v.x / L, y: v.y / L };
}
function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }
function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

module.exports = { Main };

Main.BALL_PRIOR = [0.70, 0.55, 0.45, 0.55, 0.45, 0.40, 0.75, 0.50];  // 回血/护盾/加速/伤害/攻速/弹速/吸血/大弹


};
__defs["brain/fuse.js"] = function (module, exports, require) {
/* ============================================================
 * brain/fuse.js —— 融合层
 *   1) 权重曲线：w主(c) 随危急度变化，w潜 = 1 − w主（和恒为 1）；
 *      两端潜意识更重，0.8 附近主意识达峰，之后陡降——
 *      曲线本身是可训练参数（默认给一组初值）。
 *   2) 否决：主意识 veto 时，直接改用主意识给的方向（替代潜意识这一步）。
 *   3) 主意识下发的 profile 已在这一步之前交给潜意识（影响其应激）。
 * ============================================================ */
"use strict";

/* 五个结点（少苏 2026-12-02 定）：
 *   c = 0    → 潜意识 0      （安全时完全听军师）
 *   c = 0.3  → 0.15         （有苗头，交给本能一点）
 *   c = 0.4  → 0.05         （谷底，军师重新接管）
 *   c = 0.8  → 0.30         （缓升）
 *   c = 1    → 0.80         （陡升，本能主导，军师仍留 20% 可压）
 * 五个高度是可训练参数，初值只是设定。 */
const KNOTS_C = [0, 0.3, 0.4, 0.8, 1];
const KNOTS_W_DEFAULT = [0, 0.15, 0.05, 0.30, 0.80];
let KNOTS_W = KNOTS_W_DEFAULT.slice();

function wSubAt(c, W) {
  c = clamp01(c);
  const Wt = W || KNOTS_W;
  if (c <= KNOTS_C[0]) return Wt[0];
  for (let i = 0; i < KNOTS_C.length - 1; i++) {
    if (c <= KNOTS_C[i + 1]) {
      const t = (c - KNOTS_C[i]) / (KNOTS_C[i + 1] - KNOTS_C[i]);
      return Wt[i] + (Wt[i + 1] - Wt[i]) * t;
    }
  }
  return Wt[KNOTS_C.length - 1];
}
function wSub(c, knots) { return clamp01(wSubAt(c, knots)); }
function setKnots(a) {
  for (let i = 0; i < 5; i++) KNOTS_W[i] = Math.max(0, Math.min(0.95, +a[i]));
  return KNOTS_W.slice();
}

/* plan: main.plan 的返回；subOut: sub.step 的返回 */
function fuse(snapshot, plan, subOut) {
  const c = subOut ? subOut.c : 0.5;
  const ws = wSub(c, plan && plan.knots ? plan.knots : null);
  const wm = 1 - ws;

  let mx = 0, my = 0;
  if (plan && plan.veto) {
    mx = plan.dir.x; my = plan.dir.y;
  } else {
    const s = subOut ? subOut.move : { x: 0, y: 0 };
    const d = plan ? plan.dir : { x: 0, y: 0 };
    mx = s.x * ws + d.x * wm;
    my = s.y * ws + d.y * wm;
  }
  const L = Math.hypot(mx, my) || 1;
  mx /= L; my /= L;

  const near = nearestEnemy(snapshot);
  const aim = near ? leadAim(snapshot) : { x: snapshot.player.x, y: snapshot.player.y };
  const fireBias = plan ? plan.profile.fireBias : 0.5;
  const attack = !!near && fireBias > -0.6;

  return {
    move: { x: mx, y: my },
    aim, attack,
    meta: { c, wm, ws, veto: !!(plan && plan.veto), goal: plan ? plan.goal : "-", P: plan ? plan.P : 0 }
  };
}

/* 提前量：子弹飞到敌人当前位置要 t 秒，那 t 秒里敌人还会动。
   迭代两轮收敛；速度取桩/征戮的玩家弹速。 */
const BULLET_SPEED = 980;
function leadAim(s, speed) {
  const p = s.player;
  const e = nearestEnemy(s);
  if (!e) return { x: p.x, y: p.y };
  const v = speed || BULLET_SPEED;
  const evx = e.vx || 0, evy = e.vy || 0;
  let t = Math.hypot(e.x - p.x, e.y - p.y) / v;
  for (let i = 0; i < 2; i++) {
    const tx = e.x + evx * t, ty = e.y + evy * t;
    t = Math.hypot(tx - p.x, ty - p.y) / v;
  }
  return { x: e.x + evx * t, y: e.y + evy * t };
}


/* 墙外的敌人：不当作攻击目标（打了也白打），但仍然计入危急值 */
function outsideArena(e, s) {
  if (!s || !s.arena) return false;
  const w = s.arena.w, h = s.arena.h;
  return e.x < 0 || e.y < 0 || e.x > w || e.y > h;
}

function nearestEnemy(s) {
  const p = s.player; let best = null, bd = 1e9;
  const ENV = (typeof process !== "undefined" && process.env) || {};
  const viewOnly = ENV.ZR_VIEW_OLD === "1";
  const v = s.view;
  for (const e of s.enemies || []) {
    if (outsideArena(e, s)) continue;   // 墙外的不打
    if (viewOnly && v && (Math.abs(e.x - p.x) > v.w / 2 || Math.abs(e.y - p.y) > v.h / 2)) continue; // 只打视野内
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }

module.exports = { fuse, wSub, wMain: wSub, setKnots, leadAim, nearestEnemy, outsideArena, KNOTS_C, KNOTS_W, KNOTS_W_DEFAULT };

};
__defs["brain/tributary.js"] = function (module, exports, require) {
"use strict";
/**
 * tributary.js —— 主意识：印象层（块理想度）+ 候选目的点 + 每点 8 条引流子
 * 依据 2026-12-03 少苏拍板的链路：
 *   1) 印象层按块理想度（平均与最低各半）排块，取前三 + 有道具的块（不限量）；
 *   2) 块内取小安全圆（半径 40px）作候选目的点，圆心距玩家 ≤ 470px（400 路径 + 70 圆）；
 *   3) 每个候选目的点 8 条引流子，视界 1 秒，只算可能影响自己的敌人与弹幕；
 *      抵达即止；引流子自己的 C ≥ 0.9 也止（死亡/绝路自然终止）；
 *   4) 同一目的点内：先按安全度分布筛无收益路径，再与有收益路径按选择倾向（J = 安全分布 + 收益）筛；
 *   5) 跨目的点按评分一锅比；
 *   6) 执行交给潜意识（方向 + 路径点），玩家 c ≥ 0.9 主意识停算，降到 0.85 以下恢复。
 *
 * 扇形（二阶印象层）本轮暂不参与筛选，只做诊断量输出（存活扇区数），
 * 因为拍板链路里块理想度直接用块内采样，扇形的格宽/半径还有待议（见 可能问题.md 第 7 条）。
 */

const O = {
  DT: 0.05,
  SUBSTEPS: 3,          // 每个推演步再细分（惯性积分用，3 × 1/60 秒）
  TAU: 0.11,            // 移速时间常数（秒）：游戏阻尼 0.86/帧@60fps → −1/(60·ln0.86) ≈ 0.111
  SPEED: 400,           // 会被快照 stats.speed（真实稳态速度）覆盖
  BULLET_SPEED: 980,     // 真机子弹 900，桩 980；按快照 stats.bulletSpeed 覆盖
  FIRE_CD: 0.125,        // 粒子枪射击间隔，按快照 stats.fireCD 覆盖
  DMG_REAL: 0,           // 单发真实伤害（含永久道具加成），0 = 用 build 推算
  T_MAX: 2.5,           // 引流子视界（秒）——12/04 少苏定：主意识规划统一 2.5 秒
  T_MIN: 0.4,           // 最短路径长度 / 原地也要付这 0.4 秒的暴露（少苏 12/4 由 0.8 改 0.4）
  BLOCK: 200,           // 印象层块尺寸
  R_SAFE: 40,           // 目的点安全圆半径（印象层里较小）
  R_BIG: 70,            // 圆心距上限里含的大圆半径
  R_REACH: 1040,        // 目的点距玩家上限 = SPEED*T_MAX + R_SAFE
  K1: 6,                // 危险半径 = K1 * 玩家半径（12/03 扫参：6 最好，9.20 波）
  K2: 16,               // 攻击专用的危险半径 = K2 * 敌人半径（12/04 少苏定，初值 16，进参数向量）
  K: 6,                 // D = e^(K(1−S))；攻击用 e^(K·d)−1
  MAP_CELL: 60,         // 安全度图格宽（铺满整个视野）
  STILL_INT: 1.2,       // 脚下 1 秒危险积分低于它才算“安全”，可站桩
  GOAL_ALPHA: 0.5,      // 目的点评分（12/04 取消现实主义原则：取安全圆的最低安全值，不乘小于 1 的系数）
  GOAL_MODE: 'min',     // 'min'＝圆内最差处（默认）；'avg'＝圆内平均（可实验切换）
  N_SEED: 8,
  TURN: [ 0, -10, 10, -20, 20 ],  // 每步允许的转向（度）；并列时优先直行，避免无威胁时绕圈
  SEEK_DEV: 25,   // 引流子偏离目的点方向的罚分（D 单位/弧度）：越大越“朝目的点走”
  N_SECTOR: 72,          // 二级印象层：整圈切 72 格（每格 5°）
  ATTRACT_W: 0.3,        // 目的点引力强度
  ATTRACT_SIGMA: 30,     // 引力衰减宽度（度）
  SEED_MIN_O: 0.3,       // 扇区存活度 ≥ 此值才撒种
  CHILL_SLOW: 0.35,      // 「冷冻」移速 -35%（雪花精接触 / 寒霜波）
  CHILL_DUR: 4,          // 「冷冻」持续 4 秒
  ITEM_R: 30,            // 沿途“吃到”道具的判定半径（= 游戏的拾取距离）
  ITEM_HIT_R: 10,        // 道具当目的地时的“到达”半径：路径要穿过道具，不是停在 30px 的拾取圈边
  EDGE_S0: 0.2,          // 12/12 少苏定：线段安全值低于它，危险度按幂律发散；之上与旧函数一致
  EDGE_C: 30000,         // 发散系数：D += C·((S0/S)²−1)；S=0（线段擦到实体）直接封顶 1e7
  ITEM_V: 0.6,
  ITEM_PERM_SEC: 60,     // 永久道具的名义价值：一分钟的得分能力（只用于“多件里选哪件”）
  PERM_R: 10,            // 生存类道具折算用的掉血速度（血/秒；校准 hpRate 后可覆盖）
  SWAP_D: 320,           // 腾格子：离目标消耗品这么近时，若它比手上最便宜的那件值钱，就先把手上的用掉
  ITEM_MEM_TTL: 10,      // 道具记忆：从快照消失后还记它多少秒（期间仍当目标去拿）
  ITEM_GOALS: 4,         // 甲++（12/13 少苏定）：目的地候选里最多几件道具（与安全块同台比，0=只留安全块）
  GOAL_BAND: 0.02,       // 甲++ 承诺带：上一目的点分数在最优的 2% 以内就继续用它，防止每帧换目标
  ITEM_ALPHA: [8, 8, 8, 8, 8, 8, 8, 8],   // 每种道具的道具评分系数 α（可训练，12/04 少苏定：上调到 8）
  HOLD_C: 0.85,
  RESUME_C: 0.8,
  R_PLAYER: 12,
  KAPPA: 0.0001,        // 存活模型：每秒死亡率 = κ·D（12/08 真机 15 局标定）
  K_RATE: 40.17,        // 得分速率 K（分/秒，12/08 真机 15 局标定）
  SCORE: 'dt',          // 'dt' = 最终积分口径（ΔT）；'old' = 旧三项相加（仅 A/B 用）
  /* 把握 = σ(SIG_K·(w1·绝对好坏 + w2·稳定度 + w3·方向跟随度 − 0.5))（12/08 少苏原设计，三项都进参数向量） */
  W_POS: 0.6, W_STAB: 0.2, W_FOLLOW: 0.2, SIG_K: 6,
  /* 攻击评分的击退项（12/06 少苏定：ΔD击杀/t_kill + ΔD击退×每秒命中次数） */
  KB_FORCE: 60,         // 粒子枪击退力（CONFIG.weapons.particle.knockback）
  KB_SCALE: 750,        // 击退力 → 初速的换算系数
  KB_DUR: 0.4,          // 击退速度线性衰减时长（位移 = v0·T/2）
  KB_MULT: 1,           // 击退力倍率（泰坦之拳等，快照 stats 可覆盖）
  /* 磁铁规则（12/09 少苏定）：空槽优先去捡；持有且把握 < MAGNET_C 且周围可吸道具 >= MAGNET_N 就用 */
  MAGNET_C: 0.5,        // 把握阈值
  MAGNET_R: 1500,       // 有效吸引半径（300px/s × 5s）
  MAGNET_N: 3           // 周围可吸道具数门槛
};
const BASE_PERM_R = O.PERM_R;   // 无校准时的掉血速度（permValue 用；有 hpRateByWave 时按波覆盖）

/* ---------- 道具使用：冷启动硬规则 → 样本足够后交给表 + 门槛（12/04 少苏定 B 项） ---------- */
const ITEM_KINDS = ['paralyze', 'potion', 'bomb', 'ironskin', 'magnet', 'rampage', 'torch', 'dive'];

/* ---------- 三：道具体系（12/08 少苏批） ---------- */
/* 消耗品使用门槛：初值 = 值多少秒的 K（分/秒）。实际判定时换算成分：θ_分 = θ_秒 × K_rate。
   顺序同 ITEM_KINDS：麻痹、治疗、炸弹、铁皮、磁铁、狂怒、手电、潜水。*/
const ITEM_THETA_SEC = [8, 6, 3, 12, 5, 5, 10, 10];
/* 永久道具：只对粒子枪（三棱镜/剑气等副武器一律无视，不建表不绕路）。
   kind → { k: 是否提高输出（强化子弹/百万伏特/耍刀诀/战术卷轴/绝对零度/神鲸/漩涡/能量溢出），
            t: 是否改善生存（坚韧之盾/活力胶囊/生命水晶/疾风步/忍术秘籍/泰坦之拳） } */
const PERM_ITEMS = {
  bullet: { k: 1, t: 0 }, volt: { k: 1, t: 0 }, scytheDance: { k: 1, t: 0 },
  scroll: { k: 1, t: 0 }, absoluteZero: { k: 1, t: 0 }, shenWhale: { k: 1, t: 0 },
  vortexAmp: { k: 1, t: 0 }, spearOverflow: { k: 1, t: 0 },
  guard: { k: 0, t: 1 }, vital: { k: 0, t: 1 }, crystal: { k: 0, t: 1 },
  swift: { k: 0, t: 1 }, ninja: { k: 0, t: 1 }, titan: { k: 0, t: 1 },
  prism: { k: 0, t: 0 }, sword: { k: 0, t: 0 }
};
/* 当前装备的得分速率（分/秒）：K 与输出成正比，输出由单发伤害与射击间隔决定。
   永久道具改的是这两项，快照 stats 里已经是真值，所以这里直接读，不再维护道具层数。*/
function kRate(snap) {
  const st = (snap && snap.stats) || {};
  const dmg = st.dmg > 0 ? st.dmg : 6;
  const cd = st.fireCD > 0 ? st.fireCD : 0.125;
  return O.K_RATE * (dmg / 6) * (0.125 / cd);
}
/** 一件道具的价值（分）：只用于“多件里选哪一件”，不参与选路（少苏 12/08 定） */
/* 永久道具分项价值（少苏 12/09 批）：价值 = ΔK×剩余时长；生存类按掉血速度 r 折成等值秒。
   frac 来自 1.6 的道具数值（只对粒子枪与通用属性计值；武器专属一律 0）。 */
const PERM_FRAC = {
  bullet: 3 / 6,    // 单发 6→9（+50%）
  scroll: 0.08,     // 全输出 +8%
  guard: 2 / 24,    // 防御 +2，典型一击 24
  swift: 0.02,      // 移速 +5%（先验 2% 存活时长）
  ninja: 0.015      // 冲刺冷却 −0.2s（先验 1.5%）
};
function permValue(kind, o) {
  const K = ((o && o.K_RATE) || O.K_RATE);
  const T = ((o && o.ITEM_PERM_SEC) || O.ITEM_PERM_SEC || 60);
  const r = Math.max(0.1, (o && o.PERM_R) || O.PERM_R || 10);
  if (kind === 'vital') return Math.min(0.5 / r, 0.25) * T * K;   // 回血 0.5/s，最多按 25% 存活时长
  if (kind === 'crystal') return (10 / r) * K;                    // 上限 +10 ≈ 10/r 秒
  const f = PERM_FRAC[kind];
  return (f != null) ? f * K * T : 0;                             // 其余 7 件武器专属/只改击退 → 0
}
function itemValue(it, o) {
  const kind = it.kind || ITEM_KINDS[itemIndex(it)];
  const KR = (o && o.K_RATE) || O.K_RATE;
  if (kind && PERM_ITEMS[kind]) return permValue(kind, o);        // 永久：分项 ΔK×剩余时长
  return (ITEM_THETA_SEC[itemIndex(it)] || 3) * KR;               // 消耗：θ 秒的得分能力（燃眉之急未建模）
}
const ITEM_PRIOR = [0.30, 0.55, 0.50, 0.35, 0.22, 0.40, 0.18, 0.18]; // 期望收益先验（0–1）
const PRIOR_SCALE = 0.3;   // 先验×0.3，别让它压过经验
const M_PRIOR = 2;         // 先验伪样本数
const N_COLD = 5;          // 该桶该道具样本 < 5 → 用硬规则
const THETA = 0.10;        // 使用门槛（可训练）
const LEARN = new Array(72).fill(0).map(() => ({ n: 0, sum: 0 }));
const PENDING = [];        // 用后待结算：{b,k,t,cost}
/* 铁皮（12/14 少苏特批）：不进 72 格经验表——它挡下的是伤害，不是走位代价。
   价值（秒）= blockedWin ÷ 用前受伤率（血/秒）；用前受伤率取记录器的 preDmg/preSpan。
   样本由 wrapper 每 2 秒从 localStorage 灌进来（window.ZR.itemSamples → ingestSamples）。 */
const IRON_K = ITEM_KINDS.indexOf('ironskin');
const IRON_PRIOR_SEC = 9.5;   // 12/08 手打样本：铁皮吸收 37.5 伤 → 约 9.5 秒
const IRON_TABLE = { n: 0, sum: 0 };

let _lastC = 0;
let _holding = false;
let _lastT = 0;
let _lastScore = 0;
let _goalKey = null;       // 甲++ 承诺带：上一决策选中的目的点（"b:gx,gy" 或 "i:id"）

/** 目的点身份：安全块用格坐标，道具用 id（没有 id 时用坐标） */
function goalKeyOf(d) {
  if (!d) return null;
  if (d.item) return (d.itId != null) ? ('i' + d.itId) : ('p' + Math.round(d.x) + ',' + Math.round(d.y));
  return 'b' + d.gx + ',' + d.gy;
}

/** 新开一局（时间倒退，或得分回落）时清掉跨局状态 */
function resetIfNewRun(snap) {
  const t = snap.t || 0;
  const sc = snap.score || 0;
  if (t < _lastT || sc + 1e-9 < _lastScore) {
    _holding = false; _lastC = 0; _H.t = null; _H.follow = []; _H.stab = []; _H.pos = []; _IMEM.length = 0; _goalKey = null;
  }
  _lastT = t; _lastScore = sc;
}

/* ---------- 道具记忆（12/09 少苏定）：道具离开快照/视线后仍记着它在哪，别一走开就忘 ----------
   记忆按「同类 + 80px 内最近」合并，避免磁铁吸动位置后留下两个影子；
   超过 ITEM_MEM_TTL 秒没再看见就忘掉；在脚下 40px 内消失视为已被捡走，0.5 秒后忘掉。*/
const _IMEM = [];
function _mergeItemMem(snap, items, o) {
  const now = (typeof snap.t === "number") ? snap.t : (Date.now() / 1000);
  const ttl = (o && o.ITEM_MEM_TTL != null) ? o.ITEM_MEM_TTL : 10;
  const p = snap.player || { x: 0, y: 0 };
  const used = new Set();
  for (const it of items) {
    let best = null, bd = 80 * 80;
    for (const m of _IMEM) {
      if (used.has(m) || String(m.kind) !== String(it.kind)) continue;
      const d2 = dist2(m.x, m.y, it.x, it.y);
      if (d2 <= bd) { bd = d2; best = m; }
    }
    if (!best) { best = { kind: it.kind, x: it.x, y: it.y, consumable: it.consumable, seen: now }; _IMEM.push(best); }
    best.x = it.x; best.y = it.y; best.seen = now; best.consumable = it.consumable;
    used.add(best);
  }
  for (let i = _IMEM.length - 1; i >= 0; i--) {
    const m = _IMEM[i];
    if (used.has(m)) continue;
    const age = now - m.seen;
    const near = Math.hypot(m.x - p.x, m.y - p.y) < 40;
    if (age > ttl || (age > 0.5 && near)) _IMEM.splice(i, 1);
  }
  const out = items.slice();
  for (const m of _IMEM) {
    if (used.has(m)) continue;
    out.push({ x: m.x, y: m.y, id: "mem-" + m.kind, kind: m.kind, consumable: m.consumable, mem: true, seen: m.seen });
  }
  return out;
}

function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function dist2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
function norm(x, y) { const l = Math.hypot(x, y) || 1; return { x: x / l, y: y / l }; }

/* ---------- 把握三项：绝对好坏 / 稳定度（输入变化 vs 路径变化）/ 方向跟随度（12/08 少苏原设计） ---------- */
const _H = { t: null, enemies: [], bullets: [], items: [], path: null, pos: [], follow: [], stab: [] };

function _posList(arr) { return arr.map(o => ({ x: o.x, y: o.y, id: o.id != null ? o.id : null })); }

function _moveDelta(prev, now, scale) {
  if (!prev.length) return 0;
  let sum = 0, n = 0;
  for (let i = 0; i < now.length; i++) {
    const a = now[i];
    let best = Infinity;
    for (let j = 0; j < prev.length; j++) {
      const b = prev[j];
      if (a.id != null && b.id != null && a.id !== b.id) continue;   // 有 id 就按 id 配对
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < best) best = d;
    }
    if (best === Infinity) best = 0;   // 新出现的单位按“数量差”另计
    sum += Math.min(best / scale, 1); n++;
  }
  const extra = Math.abs(now.length - prev.length) / Math.max(1, now.length);
  return Math.min(1, sum / Math.max(1, n) + extra);
}

function _stabilityAndFollow(snap, path, p) {
  const now = {
    t: snap.t || 0,
    enemies: _posList(snap.enemies || []),
    bullets: _posList(snap.enemyBullets || []),
    items: _posList(snap.items || snap.balls || []),
  };
  let stab;
  if (_H.t == null || now.t < _H.t) {
    stab = 0.5;                                    // 首次决策：中性
    _H.follow = []; _H.stab = [];
  } else {
    const dE = _moveDelta(_H.enemies, now.enemies, 30);
    const dB = _moveDelta(_H.bullets, now.bullets, 30);
    const dS = _moveDelta(_H.items, now.items, 50);
    const dIn = Math.min(2, 0.4 * dE + 0.4 * dB + 0.2 * dS);
    let dOut = 0;
    if (_H.path && _H.path.length) {
      const m = Math.min(20, path.length);
      let sum = 0, cnt = 0;
      for (let i = 0; i < m; i++) {
        let best = Infinity;
        for (const q of _H.path) {
          const d = Math.hypot(path[i].x - q.x, path[i].y - q.y);
          if (d < best) best = d;
        }
        sum += best; cnt++;
      }
      dOut = (sum / Math.max(1, cnt)) / 50;
    }
    stab = 1 - clamp01(dOut / (1.0 * dIn + 0.5));
  }
  _H.stab.push(stab); if (_H.stab.length > 3) _H.stab.shift();
  const stabSmooth = _H.stab.reduce((a, b) => a + b, 0) / _H.stab.length;

  // 方向跟随度：路径方向 vs 0.2 秒内实际位移方向（位移 <1px 不记）
  let follow = _H.follow.length ? _H.follow[_H.follow.length - 1] : 1;
  const old = _H.pos.find(q => q.t <= now.t - 0.2) || null;
  if (old) {
    const ax = p.x - old.x, ay = p.y - old.y;
    if (Math.hypot(ax, ay) >= 1) {
      const k = Math.min(8, Math.max(0, path.length - 1));
      const tx = path[k].x - p.x, ty = path[k].y - p.y;
      const la = Math.hypot(ax, ay), lt = Math.hypot(tx, ty) || 1;
      follow = clamp01((1 + (ax * tx + ay * ty) / (la * lt)) / 2);
    }
  }
  _H.follow.push(follow); if (_H.follow.length > 7) _H.follow.shift();
  const followAvg = _H.follow.reduce((a, b) => a + b, 0) / _H.follow.length;

  _H.t = now.t; _H.enemies = now.enemies; _H.bullets = now.bullets; _H.items = now.items;
  _H.path = path.map(q => ({ x: q.x, y: q.y }));
  _H.pos.push({ x: p.x, y: p.y, t: now.t }); if (_H.pos.length > 40) _H.pos.shift();
  return { stab: stabSmooth, follow: followAvg };
}

/** 组装一次决策要用的静态表（敌人、子弹、道具） */
function makeIndex(snap, opt) {
  const o = Object.assign({}, O, opt || {});
  const p = snap.player;
  const r = (p && p.r) || o.R_PLAYER;
  const R1 = o.K1 * r;
  const ALLVIEW = (typeof process !== 'undefined' && process.env && process.env.ZR_ALLVIEW === '1');
  /* 12/13 少苏批：感知半径按“规划可达范围 + 视界内该实体能走的距离”筛，
     不再按屏幕半屏——屏幕外、规划视界内的威胁也要进推演。 */
  const spd0 = (snap.stats && snap.stats.speed > 0) ? snap.stats.speed : o.SPEED;
  const reach0 = Math.max(300, spd0 * o.T_MAX + o.R_SAFE);
  const keepAt = (x, y, sp) => {
    if (ALLVIEW || !p) return true;
    return Math.hypot(x - p.x, y - p.y) <= reach0 + R1 + Math.max(0, sp || 0) * o.T_MAX;
  };
  const enemies = (snap.enemies || [])
    .filter(e => keepAt(e.x, e.y, Math.max(300, Math.hypot(e.vx || 0, e.vy || 0))))
    .map((e, i) => ({ x: e.x, y: e.y, r: (e.r || 14), hp: e.hp, vx: e.vx || 0, vy: e.vy || 0,
                 type: e.type || '?', db: (e.type === 'snowflake' ? 'chill' : (e.db || null)),
                 ft: e.ft, bs: e.bs, kb: e.kb || 0, id: (e.id != null ? e.id : i) }));
  const bullets = (snap.enemyBullets || [])
    .filter(b => keepAt(b.x, b.y, Math.hypot(b.vx || 0, b.vy || 0)))
    .map(b => ({ x: b.x, y: b.y, vx: b.vx || 0, vy: b.vy || 0, r: b.r, damage: (b.damage != null ? b.damage : (b.dmg || 0)), frost: !!(b.frost || b.isFrost) }));
  const items = ((snap.items || snap.balls || [])).map(it => ({ x: it.x, y: it.y, id: it.id, kind: it.kind, consumable: it.consumable, t: it.t, age: it.age, ttl: it.ttl }));
  /* 麻痹电场（12/14 少苏定：AI 必须看见）：快照里的 life 是剩余秒数，推演里 t < life 就有场 */
  const fields = (Array.isArray(snap.fields) ? snap.fields : [])
    .filter(f => f && isFinite(f.x) && isFinite(f.y) && (f.life == null || f.life > 0))
    .map(f => ({ x: +f.x, y: +f.y, r: (f.r > 0 ? +f.r : null), life: (f.life == null ? Infinity : +f.life) }));
  // 道具记忆：离开快照后仍记得位置（少苏 12/09 定），合并进候选；itemsSeen 只数“这一帧真看见的”
  const itemsSeen = items.length;
  const itemsAll = _mergeItemMem(snap, items, o);
  // 真实数值（12/04 少苏要求）：移速/攻速/弹速/单发伤害都可能被永久道具改动，路径时间与 tt_kill 都要用真值
  const st = (snap && snap.stats) || {};
  /* 生存类道具的价值要用实测掉血速度折 T（12/09 少苏定）：校准里按波统计的 hpRateByWave
     优先；没有校准（或该波没数据）就退回常量 PERM_R。绝不让上一帧的值留在 o 上。 */
  if (Array.isArray(o.HP_RATES) && o.HP_RATES.length) {
    const wi = Math.max(0, Math.min(o.HP_RATES.length - 1, (snap.wave || 1) | 0));
    const hr = o.HP_RATES[wi];
    o.PERM_R = (hr > 0) ? hr : BASE_PERM_R;
  } else if (o.PERM_R !== BASE_PERM_R) {
    o.PERM_R = BASE_PERM_R;
  }
  if (st.speed > 0) o.SPEED = st.speed;
  /* 12/10：stats.speed 已是真实稳态速度（加速度·阻尼平衡），推演不再放大 63%。
     当前冷冻已含在 stats.speed 里，把它剥出来存 SPEED_CLR，推演中再按剩余冷冻时间减速，
     否则同一次冷冻会被算两遍。 */
  o.SPEED_CLR = (st.chill > 0) ? (o.SPEED / Math.max(1e-6, 1 - (o.CHILL_SLOW || 0.35))) : o.SPEED;
  o.R_REACH = Math.max(300, o.SPEED * o.T_MAX + o.R_SAFE);
  if (st.bulletSpeed > 0) o.BULLET_SPEED = st.bulletSpeed;
  if (st.fireCD > 0) o.FIRE_CD = st.fireCD;
  if (st.dmg > 0) o.DMG_REAL = st.dmg;
  if (st.kbMult > 0) o.KB_MULT = st.kbMult;
  const kcfg = (snap.cfg && snap.cfg.knock) || null;
  if (kcfg) {
    if (kcfg.force > 0) o.KB_FORCE = kcfg.force;
    if (kcfg.scale > 0) o.KB_SCALE = kcfg.scale;
    if (kcfg.dur > 0) o.KB_DUR = kcfg.dur;
  }
  /* 感知失真（12/08 三）：减速/冻伤/湖面/水中，速度按快照真值走；灼烧/中毒按一阶近似抬高 D */
  const dot = (st.burn > 0 ? 0.15 : 0) + (st.poison > 0 ? 0.1 : 0);
  const knock = { force: o.KB_FORCE, scale: o.KB_SCALE, dur: o.KB_DUR, mult: o.KB_MULT };
  // 有效 DPS（粒子枪、命中率 0.9）：死亡爆发的击杀时间要用它
  const dps = ((o.DMG_REAL > 0 ? o.DMG_REAL : 6) / (o.FIRE_CD > 0 ? o.FIRE_CD : 0.125)) * 0.9;
  return { o, r, R1, enemies, bullets, fields: fields.slice(), items: itemsAll, itemsSeen, cfg: snap.cfg || null, knock, dot, dps,
           chillT0: Math.max(0, Number(st.chillT) || 0), speedClr: (o.SPEED_CLR || o.SPEED),
           world: o.WORLD || null, px: (p ? p.x : 0), py: (p ? p.y : 0),
           inv: (snap.inventory || []), invSlots: (snap.invSlots || 3) };
}

/* 12/11 少苏定：命中圈按真实几何算——玩家核心 8（game.js CONFIG.player.coreRadius）＋实体半径。
   旧代码子弹零区是“>12 取 b.r，否则 8”，敌人零区是玩家视觉半径 12（不是 e.r+8），都少算了一个核心。 */
const HIT_CORE = 8;
const EDGE_MAX = 1e7;   // 12/12：S=0 的封顶（远大于任何真实代价，比较时等价于“禁行”）

/* 12/12 少苏定（幂律 + 线段最近点）：安全值的输入从“采样点”改成“这一步的线段”。
   子弹也在动，最近点按相对运动算；换算仍用同一套 rr、R1，所以远场与旧函数完全一致。 */
function segPointDist(ax, ay, bx, by, px, py) {
  const dx = bx - ax, dy = by - ay;
  const L2 = dx * dx + dy * dy;
  if (L2 < 1e-9) return Math.hypot(px - ax, py - ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / L2;
  if (t < 0) t = 0; else if (t > 1) t = 1;
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}
function segSegDist(ax, ay, bx, by, cx, cy, dx, dy) {
  const ux = bx - ax, uy = by - ay, vx = dx - cx, vy = dy - cy;
  const cr = (px, py, qx, qy) => px * qy - py * qx;
  const o1 = cr(ux, uy, cx - ax, cy - ay), o2 = cr(ux, uy, dx - ax, dy - ay);
  const o3 = cr(vx, vy, ax - cx, ay - cy), o4 = cr(vx, vy, bx - cx, by - cy);
  if (((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))) return 0;
  return Math.min(
    segPointDist(ax, ay, bx, by, cx, cy),
    segPointDist(ax, ay, bx, by, dx, dy),
    segPointDist(cx, cy, dx, dy, ax, ay),
    segPointDist(cx, cy, dx, dy, bx, by)
  );
}
function segRingDist(ax, ay, bx, by, cx, cy, rad) {
  const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
  let dmin = Math.hypot(ax - cx, ay - cy);
  let dmax = dmin;
  const d1 = Math.hypot(bx - cx, by - cy);
  if (d1 < dmin) dmin = d1;
  if (d1 > dmax) dmax = d1;
  const t = L2 > 1e-9 ? ((cx - ax) * dx + (cy - ay) * dy) / L2 : -1;
  if (t > 0 && t < 1) {
    const d = Math.hypot(ax + dx * t - cx, ay + dy * t - cy);
    if (d < dmin) dmin = d;
    if (d > dmax) dmax = d;
  }
  if (rad >= dmin && rad <= dmax) return 0;
  return Math.min(Math.abs(dmin - rad), Math.abs(dmax - rad));
}

/** 单点安全度：敌人坑与 0.6 秒内弹道取最低 */
function safety(idx, x, y) {
  const { R1, enemies, bullets } = idx;
  let S = 1;
  for (let i = 0; i < enemies.length; i++) {
    const e = enemies[i];
    const d = Math.hypot(x - e.x, y - e.y);
    if (d >= R1) continue;
    const rr = HIT_CORE + (e.r > 0 ? e.r : 14);
    if (d <= rr) { S = 0; break; }
    const s = (d - rr) / (R1 - rr);
    if (s < S) S = s;
  }
  if (S > 0) {
    for (let i = 0; i < bullets.length; i++) {
      const b = bullets[i];
      const sp2 = b.vx * b.vx + b.vy * b.vy;
      if (sp2 < 1) continue;
      const tti = ((x - b.x) * b.vx + (y - b.y) * b.vy) / sp2;
      if (tti < 0 || tti > 1.0) continue;   // 看得到 1 秒内会到的子弹
      const cx = b.x + b.vx * tti, cy = b.y + b.vy * tti;
      const d = Math.hypot(x - cx, y - cy);
      if (d >= R1) continue;
      const rr = HIT_CORE + (b.r > 0 ? b.r : 5);
      if (d <= rr) { S = 0; break; }
      const s = (d - rr) / (R1 - rr);
      if (s < S) S = s;
    }
  }
  return S;
}

/* 麻痹电场（12/14 少苏定：AI 必须看见）：半径 200 内敌人速度 ×0.25、每秒 -10 血（CONFIG.items.paralyze）。
   场在落点不动、life 是剩余秒数；t ≥ life 后不再生效。快照 cfg.paralyze 给真值，缺省用游戏默认值。 */
function fieldCfg(cfg) {
  const pc = (cfg && cfg.paralyze) || {};
  return {
    radius: (pc.radius > 0) ? pc.radius : 200,
    slowMult: (pc.slowMult > 0) ? pc.slowMult : 0.25,
    dps: (pc.dps > 0) ? pc.dps : 10
  };
}
function fieldHit(fields, x, y, t, fc) {
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    if (t >= (f.life != null ? f.life : Infinity)) continue;
    const rad = (f.r > 0) ? f.r : fc.radius;
    const dx = x - f.x, dy = y - f.y;
    if (dx * dx + dy * dy <= rad * rad) return f;
  }
  return null;
}

/** 敌人类型速度表（enemyAt / fieldDeathT 共用一份） */
function enemySpeedOf(e, c) {
  if (e.type === 'chaser' || e.type === 'assassin' || e.type === 'piranha') return { sp: (c.chaser && c.chaser.speed) || 130, keep: 0 };
  if (e.type === 'dasher' || e.type === 'bladeDancer') return { sp: (c.dasher && c.dasher.speed) || 220, keep: 0 };
  if (e.type === 'shooter') { const s = c.shooter || {}; return { sp: s.speed || 90, keep: s.keep || 270 }; }
  if (e.type === 'titan' || e.type === 'storm' || e.type === 'whale' || e.type === 'golem') return { sp: (c.titan && c.titan.speed) || 50, keep: 0 };
  if (e.type === 'snowflake') return { sp: (c.snowflake && c.snowflake.speed) || 300, keep: 0 };
  return { sp: 0, keep: 0 };
}

/** 敌人按类型推到 t 秒后的位置：追兵逼近、射手保持距离、其余按速度靠近评估点。
 *  有麻痹电场时按 0.1 秒积分（场内 ×slowMult、每秒扣 dps 血，血尽返回 null=不再是威胁）；
 *  fields 为空时保持原解析式（逐位不变）。 */
function enemyAt(e, t, tx, ty, cfg, spdMul, fields) {
  if (!t) return e;
  const c = cfg || {};
  const sm = (spdMul && spdMul > 0) ? spdMul : 1;
  if (e.type === 'snowflake') ty -= (c.snowflake && c.snowflake.hover) || 250;   // 悬停在玩家上方 250px
  const dx = tx - e.x, dy = ty - e.y;
  const d = Math.hypot(dx, dy) || 1;
  const sc0 = enemySpeedOf(e, c);
  const sp = sc0.sp, keep = sc0.keep;
  if (!sp) return { x: e.x + (e.vx || 0) * t, y: e.y + (e.vy || 0) * t, r: e.r };
  if (!(fields && fields.length)) {
    let move = 0;
    if (d > keep) move = Math.min(sp * sm * t, d - keep);
    return { x: e.x + dx / d * move, y: e.y + dy / d * move, r: e.r };
  }
  const fc = fieldCfg(c);
  const STEP = 0.1;
  let x = e.x, y = e.y, hp = (e.hp != null ? e.hp : Infinity), tt = 0;
  while (tt < t - 1e-9) {
    const dt = Math.min(STEP, t - tt);
    const fh = fieldHit(fields, x, y, tt, fc);
    if (fh) {
      hp -= fc.dps * dt;
      if (hp <= 0) return null;   // 场里被耗死：这一刻起不再是威胁
    }
    const ddx = tx - x, ddy = ty - y, dd = Math.hypot(ddx, ddy) || 1;
    if (dd > keep) {
      const mv = Math.min(sp * sm * (fh ? fc.slowMult : 1) * dt, dd - keep);
      x += ddx / dd * mv; y += ddy / dd * mv;
    }
    tt += dt;
  }
  return { x, y, r: e.r };
}

/** 只算麻痹电场 DoT 的死亡时刻（秒）；不会被场耗死 → Infinity。cap 限制推演时长（死亡爆发只看 t 以内） */
function fieldDeathT(e, tx, ty, cfg, spdMul, fields, cap) {
  if (!(fields && fields.length) || e.hp == null) return Infinity;
  const c = cfg || {};
  const sm = (spdMul && spdMul > 0) ? spdMul : 1;
  let ty2 = ty;
  if (e.type === 'snowflake') ty2 -= (c.snowflake && c.snowflake.hover) || 250;
  const sc = enemySpeedOf(e, c);
  if (!sc.sp) return Infinity;
  const fc = fieldCfg(c);
  const STEP = 0.1, T = Math.max(0, cap || 0);
  let x = e.x, y = e.y, hp = e.hp, tt = 0;
  while (tt < T - 1e-9) {
    const dt = Math.min(STEP, T - tt);
    const fh = fieldHit(fields, x, y, tt, fc);
    if (fh) {
      hp -= fc.dps * dt;
      if (hp <= 0) return tt + dt;
    }
    const ddx = tx - x, ddy = ty2 - y, dd = Math.hypot(ddx, ddy) || 1;
    if (dd > sc.keep) {
      const mv = Math.min(sc.sp * sm * (fh ? fc.slowMult : 1) * dt, dd - sc.keep);
      x += ddx / dd * mv; y += ddy / dd * mv;
    }
    tt += dt;
  }
  return Infinity;
}

/** 带时间的安全度：敌人按类型移动、已有子弹外推、射手冷却到点补"还没打出来"的子弹 */
function safetyAt(idx, x, y, t, world, ax, ay) {
  const { R1 } = idx;
  const cfg = idx.cfg || {};
  const sm = (world && world.slowSpd) || 1;
  const segOn = (typeof ax === 'number' && typeof ay === 'number');
  let S = 1;
  for (let i = 0; i < idx.enemies.length; i++) {
    // 敌人追的是“玩家”，不是被评估的那个点（12/08 校准：原来朝评估点走是错的）
    const e = enemyAt(idx.enemies[i], t, idx.px, idx.py, cfg, sm, idx.fields);
    if (!e) continue;   // 已被麻痹电场耗死
    let d;
    if (segOn) {
      const mx = (ax + x) / 2, my = (ay + y) / 2;
      const half = Math.hypot(x - ax, y - ay) / 2;
      if (Math.hypot(mx - e.x, my - e.y) - half >= R1) continue;   // 线段整段都在 R1 外
      d = segPointDist(ax, ay, x, y, e.x, e.y);
    } else {
      d = Math.hypot(x - e.x, y - e.y);
    }
    if (d >= R1) continue;
    const rr = HIT_CORE + (e.r > 0 ? e.r : 14);
    if (d <= rr) { S = 0; break; }
    const s = (d - rr) / (R1 - rr);
    if (s < S) S = s;
  }
  if (S > 0) {
    const bs = idx.bullets;
    for (let i = 0; i < bs.length; i++) {
      const b = bs[i];
      const sp2 = b.vx * b.vx + b.vy * b.vy;
      if (sp2 < 1) continue;
      const bx = b.x + b.vx * t, by = b.y + b.vy * t;
      let d;
      if (segOn) {
        // 先用中点粗筛（线段整段都在 R1 外就跳过），再算线段-线段最近点
        const mx = (ax + x) / 2, my = (ay + y) / 2;
        const half = Math.hypot(x - ax, y - ay) / 2;
        let tti = ((mx - bx) * b.vx + (my - by) * b.vy) / sp2;
        if (tti < 0) tti = 0; else if (tti > 1) tti = 1;
        if (Math.hypot(mx - (bx + b.vx * tti), my - (by + b.vy * tti)) - half >= R1) continue;
        d = segSegDist(ax, ay, x, y, bx, by, bx + b.vx, by + b.vy);
      } else {
        const tti = ((x - bx) * b.vx + (y - by) * b.vy) / sp2;
        if (tti < 0 || tti > 1.0) continue;
        const cx = bx + b.vx * tti, cy = by + b.vy * tti;
        d = Math.hypot(x - cx, y - cy);
      }
      if (d >= R1) continue;
      const rr = HIT_CORE + (b.r > 0 ? b.r : 5);
      if (d <= rr) { S = 0; break; }
      const s = (d - rr) / (R1 - rr);
      if (s < S) S = s;
    }
  }
  /* 射手的"还没打出来的子弹"：冷却到点就在推演位置生成一颗朝评估点的子弹 */
  if (S > 0 && t > 0) {
    const c = cfg.shooter || {};
    const every = c.interval || 1.6;
    for (let i = 0; i < idx.enemies.length && S > 0; i++) {
      const e0 = idx.enemies[i];
      if (e0.type !== 'shooter' || e0.ft == null) continue;
      const bspd = (e0.bs && e0.bs > 0) ? e0.bs : (c.bspeed || 400);
      for (let n = 0; n < 2; n++) {
        const fired = e0.ft + n * every;
        if (fired > t) break;
        const ep = enemyAt(e0, fired, idx.px, idx.py, cfg, sm, idx.fields);
        if (!ep) break;   // 开枪前已被电场耗死
        const bx0 = idx.px - ep.x, by0 = idx.py - ep.y;   // 子弹朝“玩家”打的，不是朝评估点
        const L = Math.hypot(bx0, by0) || 1;
        const ux = bx0 / L, uy = by0 / L;
        const fly = (t - fired) * bspd;
        const bx = ep.x + ux * fly, by = ep.y + uy * fly;
        let d;
        if (segOn) {
          const mx = (ax + x) / 2, my = (ay + y) / 2;
          const half = Math.hypot(x - ax, y - ay) / 2;
          let p = ((mx - bx) * ux + (my - by) * uy) / bspd;
          if (p < 0) p = 0; else if (p > 1) p = 1;
          if (Math.hypot(mx - (bx + ux * bspd * p), my - (by + uy * bspd * p)) - half >= R1) continue;
          d = segSegDist(ax, ay, x, y, bx, by, bx + ux * bspd, by + uy * bspd);
        } else {
          const tti = ((x - bx) * ux + (y - by) * uy) / bspd;
          if (tti < 0 || tti > 1.0) continue;
          const cx = bx + ux * bspd * tti, cy = by + uy * bspd * tti;
          d = Math.hypot(x - cx, y - cy);
        }
        if (d >= R1) continue;
        if (d <= 13) { S = 0; break; }   // 射手弹半径 5（CONFIG.shooter.bulletRadius）＋核心 8
        const s = (d - 13) / (R1 - 13);
        if (s < S) S = s;
      }
    }
  }
  /* 雪花精：悬停 + 每 1.5 秒一道寒霜波（700 速、半径 40）；"这一窗内打得死"时，补上死亡 12 向爆发 */
  if (S > 0 && t > 0) {
    const c = cfg.snowflake || {};
    const every = c.interval || 1.5, fspd = c.frostSpeed || 700, fr = c.frostRadius || 40;
    const dps = idx.dps || 40;
    for (let i = 0; i < idx.enemies.length && S > 0; i++) {
      const e0 = idx.enemies[i];
      if (e0.type !== 'snowflake' || e0.ft == null) continue;
      for (let n = 0; n < 2; n++) {
        const fired = e0.ft + n * every;
        if (fired > t) break;
        const ep = enemyAt(e0, fired, idx.px, idx.py, cfg, sm, idx.fields);
        if (!ep) break;
        const L = Math.hypot(idx.px - ep.x, idx.py - ep.y) || 1;
        const ux = (idx.px - ep.x) / L, uy = (idx.py - ep.y) / L;
        const fly = Math.max(0, (t - fired) * fspd);
        const bx = ep.x + ux * fly, by = ep.y + uy * fly;
        const d = segOn ? segPointDist(ax, ay, x, y, bx, by) : Math.hypot(x - bx, y - by);
        if (d <= fr) { S = 0; break; }
        if (d < R1) { const s = (d - fr) / (R1 - fr); if (s < S) S = s; }
      }
      if (S <= 0) break;
      let tDie = (e0.hp || 1e9) / dps;
      const tFd = fieldDeathT(e0, idx.px, idx.py, cfg, sm, idx.fields, t);   // 电场耗死得更早就用它
      if (tFd < tDie) tDie = tFd;
      if (tDie <= t) {
        const ep = enemyAt(e0, tDie, idx.px, idx.py, cfg, sm, idx.fields);
        if (ep) {
          const rad = (t - tDie) * fspd;
          const d = segOn ? segRingDist(ax, ay, x, y, ep.x, ep.y, rad) : Math.abs(Math.hypot(x - ep.x, y - ep.y) - rad);
          if (d <= fr) { S = 0; break; }
          if (d < R1) { const s = (d - fr) / (R1 - fr); if (s < S) S = s; }
        }
      }
    }
  }
  return S;
}

/* 12/13：把“危险值”和“这一步的安全值”一起返回——grow 要用 S≤0 判真撞，
   路径评分要用 D 积分；一次计算两处用，不重复扫弹幕。 */
function dangerInfo(idx, x, y, t, world, ax, ay) {
  const w = world || idx.world || null;
  if (w && w.invuln && (!w.until || t <= w.until)) return { d: 1, S: 1 };
  const S = (t && t > 0) ? safetyAt(idx, x, y, t, w, ax, ay) : safety(idx, x, y);
  let d = Math.exp(idx.o.K * (1 - S)) * (1 + (idx.dot || 0));
  /* 12/12 少苏定：S→0 的危险度按幂律发散。S=0（线段已擦到实体）封顶，不再按“命中只占一步”折价；
     S ≥ S0 时发散项为 0，与旧函数逐位一致。 */
  const S0 = (idx.o.EDGE_S0 != null) ? idx.o.EDGE_S0 : 0.2;
  const C = (idx.o.EDGE_C != null) ? idx.o.EDGE_C : 0;
  if (C > 0 && S < S0) {
    const u = Math.max(1e-4, S);
    const r = S0 / u;
    d += C * (r * r - 1);
    if (d > EDGE_MAX) d = EDGE_MAX;
  }
  if (w && w.mul) d *= w.mul;
  return { d, S };
}
function danger(idx, x, y, t, world, ax, ay) {
  return dangerInfo(idx, x, y, t, world, ax, ay).d;
}

/* 一种消耗品对"世界"的修改（12/08 少苏的口径：同一条路、两个世界各跑一遍）：
 * 无敌/减速场/铁皮 = 改 D 或敌人速度；治疗只改血量，不改 D；磁铁改拾取半径，不在这里算。 */
const WORLD_OF = {
  rampage:  { until: 3,  invuln: true },
  paralyze: { until: 3,  slowSpd: 0.3 },
  ironskin: { until: 30, mul: 0.6 }
};

/** 沿一条路径算存活时间积分 ΔT（idx 决定“世界”） */
function pathDT(idx, path, o) {
  let S = 0, T = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i];
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, mt = (i - 0.5) * o.DT;
    S += danger(idx, b.x, b.y, i * o.DT, null, a.x, a.y) * o.DT;
    T += Math.exp(-o.KAPPA * S) * o.DT;
  }
  return T;
}

/** 反事实重演：同一条局面，"用这件消耗品的世界"与"不用的世界"各规划一次，比两次的 ΔT */
function worldDeltaT(snap, kind, opt) {
  const o = Object.assign({}, O, opt || {});
  const w = WORLD_OF[kind] || null;
  const base = plan(snap, o);
  const used = plan(snap, Object.assign({}, o, { WORLD: w }));
  const i0 = makeIndex(snap, o), i1 = makeIndex(snap, Object.assign({}, o, { WORLD: w }));
  const dT0 = (base.path && base.path.length > 1) ? pathDT(i0, base.path, o) : 0;
  const dT1 = (used.path && used.path.length > 1) ? pathDT(i1, used.path, o) : 0;
  const K = o.K_RATE || O.K_RATE;
  return { dT: dT0, dTuse: dT1, delta: dT1 - dT0, value: K * (dT1 - dT0) };
}

/** 走到 (x,y)、在 t 时刻会不会被冷冻：已有冰霜弹 + 推演出的寒霜波 + 死亡 12 向爆发 */
function frostHit(idx, x, y, t) {
  const PR = idx.r || 12;
  for (let i = 0; i < idx.bullets.length; i++) {
    const b = idx.bullets[i];
    if (!b.frost) continue;
    const bx = b.x + (b.vx || 0) * t, by = b.y + (b.vy || 0) * t;
    if (Math.hypot(x - bx, y - by) <= (b.r || 8) + PR) return true;
  }
  const c = (idx.cfg && idx.cfg.snowflake) || {};
  const every = c.interval || 1.5, fspd = c.frostSpeed || 700, fr = c.frostRadius || 40;
  const dps = idx.dps || 40;
  for (let i = 0; i < idx.enemies.length; i++) {
    const e = idx.enemies[i];
    if (e.type !== 'snowflake' || e.ft == null) continue;
    for (let n = 0; n < 2; n++) {
      const fired = e.ft + n * every;
      if (fired > t) break;
      const ep = enemyAt(e, fired, idx.px, idx.py, idx.cfg, 1, idx.fields);
      if (!ep) break;
      const L = Math.hypot(idx.px - ep.x, idx.py - ep.y) || 1;
      const ux = (idx.px - ep.x) / L, uy = (idx.py - ep.y) / L;
      const fly = Math.max(0, (t - fired) * fspd);
      if (Math.hypot(x - (ep.x + ux * fly), y - (ep.y + uy * fly)) <= fr + PR) return true;
    }
    let tDie = (e.hp || 1e9) / dps;
    const tFd = fieldDeathT(e, idx.px, idx.py, idx.cfg, 1, idx.fields, t);
    if (tFd < tDie) tDie = tFd;
    if (tDie <= t) {
      const ep = enemyAt(e, tDie, idx.px, idx.py, idx.cfg, 1, idx.fields);
      if (ep) {
        const rad = (t - tDie) * fspd;
        if (Math.abs(Math.hypot(x - ep.x, y - ep.y) - rad) <= fr + PR) return true;
      }
    }
  }
  return false;
}

/** 单点危险度：不依赖主意识是否在跑，供真机校准取样（每 0.1 秒调一次即可） */
function selfDanger(snap) {
  try {
    if (!snap || !snap.player) return null;
    const idx = makeIndex(snap);
    return danger(idx, snap.player.x, snap.player.y);
  } catch (e) { return null; }
}

/** 把敌人与子弹按时间 t 前推，得到那一刻的威胁布局（敌人匀速，子弹匀速） */
function predictAt(idx, t) {
  const enemies = idx.enemies.map(e => ({ x: e.x + (e.vx || 0) * t, y: e.y + (e.vy || 0) * t, r: e.r }));
  const bullets = idx.bullets.map(b => ({ x: b.x + b.vx * t, y: b.y + b.vy * t, vx: b.vx, vy: b.vy, r: b.r, damage: b.damage || 0 }));
  return { o: idx.o, r: idx.r, R1: idx.R1, enemies, bullets, items: [] };
}

/** 脚下的危险积分 */
function feetIntegral(snap, idx, horizon) {
  const p = snap.player;
  const H = horizon || 1.0;
  const n = 5;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const t = H * i / (n - 1);
    sum += danger(idx, p.x, p.y, t);
  }
  return sum * (H / (n - 1));
}

/* ---------- 安全度图：铺满整个视野（默认 60px 格） ---------- */
function buildMap(snap, idx) {
  const o = idx.o, p = snap.player;
  const cell = o.MAP_CELL;
  const vw = (snap.view && snap.view.w) || 2286;
  const vh = (snap.view && snap.view.h) || 1286;
  const x0 = Math.round((p.x - vw / 2) / cell) * cell;
  const y0 = Math.round((p.y - vh / 2) / cell) * cell;
  const nx = Math.ceil(vw / cell) + 2, ny = Math.ceil(vh / cell) + 2;
  const S = new Float32Array(nx * ny).fill(1);
  const put = (x, y, s) => {
    const ix = Math.floor((x - x0) / cell), iy = Math.floor((y - y0) / cell);
    if (ix < 0 || iy < 0 || ix >= nx || iy >= ny) return;
    const k = iy * nx + ix;
    if (s < S[k]) S[k] = s;
  };
  // 敌人：r 内为 0，r→R1 线性回升
  const R1 = idx.R1;
  for (const e of idx.enemies) {
    const i0 = Math.floor((e.x - R1 - x0) / cell), i1 = Math.ceil((e.x + R1 - x0) / cell);
    const j0 = Math.floor((e.y - R1 - y0) / cell), j1 = Math.ceil((e.y + R1 - y0) / cell);
    for (let j = Math.max(0, j0); j <= Math.min(ny - 1, j1); j++) {
      for (let i = Math.max(0, i0); i <= Math.min(nx - 1, i1); i++) {
        const cx = x0 + i * cell + cell / 2, cy = y0 + j * cell + cell / 2;
        const d = Math.hypot(cx - e.x, cy - e.y);
        if (d >= R1) continue;
        const s = d <= e.r ? 0 : (d - e.r) / (R1 - e.r);
        const k = j * nx + i;
        if (s < S[k]) S[k] = s;
      }
    }
  }
  // 子弹：未来 1 秒轨迹，每 0.1 秒落一点，半径 40px 内线性
  for (const b of idx.bullets) {
    const sp = Math.hypot(b.vx, b.vy);
    if (sp < 1) continue;
    for (let t = 0; t <= 1.0 + 1e-6; t += 0.1) {
      const bx = b.x + b.vx * t, by = b.y + b.vy * t;
      for (let dx = -40; dx <= 40; dx += 20) {
        for (let dy = -40; dy <= 40; dy += 20) {
          const dd = Math.hypot(dx, dy);
          if (dd > 40) continue;
          put(bx + dx, by + dy, Math.min(1, dd / 40));
        }
      }
    }
  }
  let min = 1, sum = 0;
  for (let k = 0; k < S.length; k++) { if (S[k] < min) min = S[k]; sum += S[k]; }
  return { nx, ny, cell, x0, y0, S, min, mean: sum / S.length };
}

/** 从安全度图取某点的 S（最近格） */
function mapAt(map, x, y) {
  const ix = Math.floor((x - map.x0) / map.cell), iy = Math.floor((y - map.y0) / map.cell);
  if (ix < 0 || iy < 0 || ix >= map.nx || iy >= map.ny) return 1;
  return map.S[iy * map.nx + ix];
}

/** 印象层：块理想度 = 0.5·平均 + 0.5·最低，采样 3×3 */
function buildBlocks(snap, idx, map) {
  const o = idx.o, p = snap.player;
  const out = [];
  const B = o.BLOCK, half = B / 2;
  const gx0 = Math.floor((p.x - o.R_REACH) / B), gx1 = Math.floor((p.x + o.R_REACH) / B);
  const gy0 = Math.floor((p.y - o.R_REACH) / B), gy1 = Math.floor((p.y + o.R_REACH) / B);
  const aw = (snap.arena && snap.arena.w) || 9000, ah = (snap.arena && snap.arena.h) || 9000;
  for (let gx = gx0; gx <= gx1; gx++) {
    for (let gy = gy0; gy <= gy1; gy++) {
      const cx = gx * B + half, cy = gy * B + half;
      if (dist2(cx, cy, p.x, p.y) > o.R_REACH * o.R_REACH) continue;
      let sum = 0, min = 1, n = 0, best = null;
      for (let sx = -1; sx <= 1; sx++) {
        for (let sy = -1; sy <= 1; sy++) {
          const x = cx + sx * 60, y = cy + sy * 60;
          const s = map ? mapAt(map, x, y) : safety(idx, x, y);
          sum += s; n++;
          if (s < min) min = s;
          if (!best || s > best.s) best = { x, y, s };
        }
      }
      const avg = sum / n;
      if (Math.hypot(best.x - p.x, best.y - p.y) > o.R_REACH) continue;
      const hasItem = idx.items.some(it => it.x >= cx - half && it.x < cx + half && it.y >= cy - half && it.y < cy + half);
      // 靠墙的块安全值天然低：离墙越近系数越低（墙边 0.6 → 内缩 35% 后 1.0）
      const dw = Math.min(cx, cy, aw - cx, ah - cy);
      const wf = 0.6 + 0.4 * clamp01(dw / (0.35 * Math.min(aw, ah) / 2));
      out.push({ gx, gy, cx, cy, avg, min, ideal: (0.5 * avg + 0.5 * min) * wf, wf, hasItem, best });
    }
  }
  return out;
}

/** 背包满时这件道具还拿不拿得到：永久可叠；消耗品要同类或“比手上最便宜的更值钱”（换格） */
function canTake(idx, it, o) {
  if (!it.consumable) return true;      // 永久道具不占格：满包也照样去捡（12/09 少苏纠正）
  const inv = (idx.inv || []).filter(x => x && x.consumable !== false);
  const slots = idx.invSlots || 3;
  if (inv.length < slots) return true;
  const k = itemIndex(it);
  if (inv.some(x => itemIndex(x) === k)) return true;
  const KR = (o && o.K_RATE) || O.K_RATE;
  let min = Infinity;
  for (const x of inv) min = Math.min(min, (ITEM_THETA_SEC[itemIndex(x)] || 3) * KR);
  return itemValue(it, o) > min;
}

function pickDestinations(blocks, p, o, idx) {
  o = o || O;
  // 目的点评分＝目的点所在安全圆的平均安全度，不乘任何小于 1 的系数（12/04 少苏取消现实主义原则）
  // 技术性并列处理：理想度相同时取离玩家近的（稳定、可复现，不改结构）
  const px = p ? p.x : 0, py = p ? p.y : 0;
  const sorted = blocks.slice().sort((a, b) => {
    if (b.ideal !== a.ideal) return b.ideal - a.ideal;
    return dist2(a.best.x, a.best.y, px, py) - dist2(b.best.x, b.best.y, px, py);
  });
  const picked = [];
  const seen = new Set();
  const push = (b) => {
    const k = b.gx + "," + b.gy;
    if (seen.has(k)) return;
    seen.add(k);
    picked.push(b);
  };
  sorted.slice(0, 12).forEach(push);             // 候选池放宽到前十二，再按最短路程过滤
  blocks.filter(b => b.hasItem).forEach(push);   // 有道具的块，不限量、直接入围
  const minD = O.SPEED * O.T_MIN;                // 甲：目的点必须至少 T_MIN 秒路程，否则不算候选
  const out = picked
    .filter(b => b.hasItem || Math.hypot(b.best.x - px, b.best.y - py) >= minD)   // 有道具的块一律入围
    .map(b => ({ gx: b.gx, gy: b.gy, x: b.best.x, y: b.best.y, goal: (o.GOAL_MODE === 'avg' ? b.avg : (o.GOAL_MODE === 'blend' ? 0.5 * b.avg + 0.5 * b.min : b.min)), bestS: b.best.s, hasItem: b.hasItem, ideal: b.ideal }));
  // 甲++（12/13 少苏定）：目的地不再“有道具就只选一件”，而是安全块 + 最多 ITEM_GOALS 件道具
  // 同台比净收益（目的价值在 plan 里加进 K×ΔT+沿途折分）。目的点仍是道具本身，能不能到由
  // 撒种与引流子自己解决。ITEM_GOALS=1 即退回旧行为（只留价值最高的那一件）。
  if (idx && idx.items && idx.items.length) {
    const px2 = p ? p.x : 0, py2 = p ? p.y : 0;
    const invN = (idx.inv || []).length, slots = idx.invSlots || 3;
    const pool = [];
    const seenIt = new Set();
    const add = (it, d, v) => {
      const k = (it.id != null) ? ('i' + it.id) : ('p' + Math.round(it.x) + ',' + Math.round(it.y));
      if (seenIt.has(k)) return;
      seenIt.add(k);
      pool.push({ it, d, v });
    };
    // 磁铁优先（12/09 少苏定）：有空槽时先拿磁铁，它能把别的道具吸过来；甲++ 下只保证它入围，不保证当选
    if (invN < slots) {
      for (const it of idx.items) {
        if (String(it.kind) !== 'magnet') continue;
        const d = Math.hypot(it.x - px2, it.y - py2);
        add(it, d, itemValue(it, o));
      }
    }
    for (const it of idx.items) {
      const d = Math.hypot(it.x - px2, it.y - py2);
      // 记忆条目只是“记得它曾在那儿”，不是地上的实体：同一类有真身时一律让真身当目的地
      if (it.mem && idx.items.some(x => !x.mem && String(x.kind) === String(it.kind))) continue;
      const v = itemValue(it, o);
      if (!(v > 0)) continue;   // 价值 0（专属武器/只改击退/三棱镜/剑气）：不建表、不绕路
      // 背包满又拿不到（没同类、也不比手上的值钱）：不值得白跑一趟
      if (!canTake(idx, it, o)) continue;
      add(it, d, v);
    }
    pool.sort((a, b) => (b.v !== a.v) ? b.v - a.v : a.d - b.d);
    const lim = Math.max(0, Math.min(pool.length, (o.ITEM_GOALS != null ? o.ITEM_GOALS : 4)));
    const itemDests = pool.slice(0, lim).map(s => {
      const it = s.it;
      return {
        gx: null, gy: null, item: true, itId: it.id != null ? it.id : null,
        x: it.x, y: it.y, goal: clamp01(safety(idx, it.x, it.y)), bestS: clamp01(safety(idx, it.x, it.y)),
        hasItem: false, ideal: s.v, itemValue: s.v, src: it
      };
    });
    return out.concat(itemDests);
  }
  return out;
}

/** 撒种：按“扇区存活度”挑出发方向（少苏原有的方法，v5 重写时被我丢了）。
 *  一条射线走到 R = SPEED·T_MAX，取沿途最小安全度当该方向的存活度；只往存活度高的扇区撒。*/
function buildSectors(snap, idx) {
  const o = idx.o, p = snap.player;
  const R = Math.max(200, Math.min(o.SPEED * o.T_MAX, o.R_REACH));
  const n = o.N_SECTOR || 72;
  const cells = [];
  for (let i = 0; i < n; i++) {
    const a = i * (360 / n) * Math.PI / 180;
    const ca = Math.cos(a), sa = Math.sin(a);
    let Smin = 1;
    for (let d = 40; d <= R; d += 40) {
      const s = safety(idx, p.x + ca * d, p.y + sa * d);
      if (s < Smin) Smin = s;
      if (Smin <= 0.2) break;               // 这条射线已经不可走了，再往下也没意义
    }
    cells.push({ i, a, o: Smin });
  }
  return cells;
}

/** 二级印象层：目的点产生引力 g = w·exp(−Δθ²/2σ²)，扇区存活度 = 原存活度 + g；
 *  只在 ≥ SEED_MIN_O 的扇区里撒种；若全不活，退回整圈前 N，交给引流子自己避。*/
function seedAngles(cells, dest, p, o) {
  const base = (dest.x === p.x && dest.y === p.y) ? 0 : Math.atan2(dest.y - p.y, dest.x - p.x);
  const sig = (o.ATTRACT_SIGMA || 30) * Math.PI / 180;
  const list = cells.map(c => {
    let d = c.a - base;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const g = (o.ATTRACT_W || 0.3) * Math.exp(-(d * d) / (2 * sig * sig));
    return { a: c.a, o: c.o + g };   // 不夹 1：夹了引力就被抹平，开阔地所有扇区打平，种子会朝固定的 0° 撒
  });
  const n0 = o.N_SEED || 8;
  let alive = list.filter(x => x.o >= (o.SEED_MIN_O || 0.3));
  if (!alive.length) alive = list.slice();
  if (alive.length <= n0) return alive.map(x => x.a);
  // 按存活度从高到低贪心取，彼此至少隔 12°，保证种子铺开又不挤在一条弧上
  alive.sort((x, y) => y.o - x.o);
  const out = [];
  const gap = 12 * Math.PI / 180;
  for (const c of alive) {
    if (out.length >= n0) break;
    let ok = true;
    for (const a of out) {
      let d = c.a - a;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      if (Math.abs(d) < gap) { ok = false; break; }
    }
    if (ok) out.push(c.a);
  }
  if (out.length < n0) for (const c of alive) { if (out.length >= n0) break; if (out.indexOf(c.a) < 0) out.push(c.a); }
  // 至少留一条正对目的点的种子：扇区存活度是“这一方向安不安全”，不能保证它离目的点最近
  let straight = true;
  for (const a of out) { let d = a - base; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) < 6 * Math.PI / 180) { straight = false; break; } }
  if (straight) { out.unshift(base); if (out.length > n0) out.pop(); }
  return out;
}

/** 惯性积分一小步：朝 h 加速，速度以 TAU 指数逼近目标速度 tgt，位移用子步累加。
    真实移动有加速/转向滞后，推演不能假设速度瞬间反向——12/10 少苏定。 */
function simStep(x, y, vx, vy, h, tgt, n, subDt, kA) {
  const ax = Math.cos(h) * tgt, ay = Math.sin(h) * tgt;
  for (let i = 0; i < n; i++) {
    vx += (ax - vx) * kA;
    vy += (ay - vy) * kA;
    x += vx * subDt; y += vy * subDt;
  }
  return { x, y, vx, vy };
}

/** 一条引流子：从玩家出发，朝目的点方向走，只算会影响到自己的敌人与弹幕。
    st 可选：中继第二段从“第一段终点”接着跑（带速度/朝向/冷冻/累计危险积分 S 起跑）。
    st.countDest=true 时把目的点那件道具也算进收益（中继件）；skipKey 用来排除最终目的点那件。 */
function grow(snap, idx, dest, angle, tmax, st) {
  const o = idx.o;
  const p = snap.player;
  const s0 = st || null;
  let x = (s0 && typeof s0.x === 'number') ? s0.x : p.x;
  let y = (s0 && typeof s0.y === 'number') ? s0.y : p.y;
  let vx = s0 ? (Number(s0.vx) || 0) : (Number(p.vx) || 0);
  let vy = s0 ? (Number(s0.vy) || 0) : (Number(p.vy) || 0);
  let heading = (s0 && typeof s0.heading === 'number') ? s0.heading : angle;
  let cost = 0, gain = 0, S = (s0 && s0.S > 0) ? s0.S : 0, dT = 0;
  const path = [{ x, y }];
  const got = (s0 && s0.got) ? s0.got : new Set();
  const skipKey = s0 && s0.skipKey ? s0.skipKey : null;
  const countDest = !!(s0 && s0.countDest);
  const kinds = [];
  const steps = Math.round(Math.max(o.DT, tmax || o.T_MAX) / o.DT);
  const rArr = dest.item ? (o.ITEM_HIT_R != null ? o.ITEM_HIT_R : 10) : o.R_SAFE;   // 道具点要穿过（10px），不是停在拾取圈 30px 边；块的目的点是安全圆
  const PR = (p.r || 12);
  let chillT = idx.chillT0 || 0;                  // 被冷冻的剩余时间：移速 -35%，同样距离要走更久
  const nSub = Math.max(1, o.SUBSTEPS | 0);
  const subDt = o.DT / nSub;
  const kApproach = 1 - Math.exp(-subDt / Math.max(0.01, o.TAU || 0.11));
  const speedClr = (idx.speedClr > 0) ? idx.speedClr : o.SPEED;
  for (let k = 0; k < steps; k++) {
    // 在五个转向里挑“下一步危险最低 + 不偏离目的点方向”的方向（引流子是朝目的点走的，不是直线扇）
    const sx = x, sy = y;   // 这一步的起点：安全值按“整段”算，不再只看落点
    const bear = Math.atan2(dest.y - y, dest.x - x);
    const slowF = chillT > 0 ? (1 - (o.CHILL_SLOW != null ? o.CHILL_SLOW : 0.35)) : 1;
    const tgt = speedClr * slowF;
    let best = null;
    for (let t = 0; t < o.TURN.length; t++) {
      const h = heading + o.TURN[t] * Math.PI / 180;
      const q = simStep(x, y, vx, vy, h, tgt, nSub, subDt, kApproach);
      const di = dangerInfo(idx, q.x, q.y, (k + 1) * o.DT, null, sx, sy);
      const d = di.d;
      let dev = h - bear;
      while (dev > Math.PI) dev -= 2 * Math.PI;
      while (dev < -Math.PI) dev += 2 * Math.PI;
      const sc = d + (o.SEEK_DEV || 0) * Math.abs(dev);
      if (!best || sc < best.sc) best = { h, x: q.x, y: q.y, vx: q.vx, vy: q.vy, d, sc, S: di.S };
    }
    x = best.x; y = best.y; vx = best.vx; vy = best.vy; heading = best.h;
    /* 12/13 少苏定：线段已经碰到实体（安全值 0）就是“会撞”，这条路径直接作废。
       命中点不再计入危险积分，路径停在撞上之前；t_hit 供“全堵死”时比谁撑得久。 */
    if (!(best.S > 0)) {
      path.push({ x, y });
      return { arrived: false, hit: true, tHit: (k + 1) * o.DT, path, cost, gain, kinds, x, y, dT,
               vx, vy, heading, chillT, S, tUsed: (k + 1) * o.DT };
    }
    // —— 预测“会不会被挂 debuff”：走到这一步的时刻 tau，检查雪花精接触、寒霜波与死亡爆发
    const tau = (k + 1) * o.DT;
    if (chillT > 0) chillT = Math.max(0, chillT - o.DT);
    for (const e of idx.enemies) {
      if (e.db !== 'chill') continue;
      if (dist2(x, y, e.x, e.y) <= Math.pow((e.r || 14) + PR + 4, 2)) chillT = Math.max(chillT, o.CHILL_DUR || 4);
    }
    if (frostHit(idx, x, y, tau)) chillT = Math.max(chillT, o.CHILL_DUR || 4);
    cost += best.d * o.DT;
    S += best.d * o.DT;
    dT += Math.exp(-o.KAPPA * S) * o.DT;   // 存活时间积分 ΔT = ∫e^(−κ∫D)dt
    path.push({ x, y });
    // 路过道具就记收益（12/10 少苏定：折成分、按吃到时的危险折现，目的点那件不计）
    for (const it of idx.items) {
      if (it.mem) continue;                 // 记忆条目不是地上的实体，不能当“路过吃到”
      const key = it.id != null ? it.id : (it.x + "," + it.y);
      if (got.has(key)) continue;
      if (!countDest && key === skipKey) continue;
      if (!countDest && dest.item && key === (dest.itId != null ? dest.itId : (dest.x + "," + dest.y))) continue;
      if (!canTake(idx, it, o)) continue;
      // 满包时“顺手”拿消耗品是假的：要先腾格，而腾格是另一次决策，不能在路径收益里白送分数。
      // 同类叠放例外（拾取直接叠层，不占格）。
      if (it.consumable && (idx.inv || []).length >= (idx.invSlots || 3)) {
        const same = (idx.inv || []).some(iv => String(iv.kind) === String(it.kind));
        if (!same) continue;
      }
      if (dist2(x, y, it.x, it.y) <= o.ITEM_R * o.ITEM_R) {
        got.add(key);
        const v = itemValue(it, o);
        if (v > 0) gain += v * Math.exp(-o.KAPPA * S);
        kinds.push(itemIndex(it));
      }
    }
    if (dist2(x, y, dest.x, dest.y) <= rArr * rArr) {
      const used = (k + 1) * o.DT;
      if (s0 && s0.noDwell) return { arrived: true, hit: false, tHit: null, path, cost, gain, kinds, x, y, dT, vx, vy, heading, chillT, S, tUsed: used };
      const dwell = Math.max(0, o.T_MIN - used);
      cost += danger(idx, dest.x, dest.y, steps * o.DT) * dwell;   // 原地/停留也要计暴露
      // 抵达后原地停留也折算进 ΔT（该点 D 视作不变 → 解析积分）
      // H_DWELL：0 = 一直停到死（1/(κD)），否则停到 H_DWELL 秒
      const H = o.H_DWELL == null ? o.T_MAX : o.H_DWELL;
      const dEnd = danger(idx, dest.x, dest.y, used);
      const Pnow = Math.exp(-o.KAPPA * S);
      if (dEnd > 1e-9) {
        const tRem = H === 0 ? Infinity : Math.max(0, H - used);
        if (tRem === Infinity) dT += Pnow / (o.KAPPA * dEnd);
        else dT += Pnow * (1 - Math.exp(-o.KAPPA * dEnd * tRem)) / (o.KAPPA * dEnd);
      } else {
        dT += Pnow * (H === 0 ? 3600 : Math.max(0, H - used));
      }
      return { arrived: true, hit: false, tHit: null, path, cost, gain, kinds, x, y, dT, vx, vy, heading, chillT, S, tUsed: used };
    }
  }
  return { arrived: false, hit: false, tHit: null, path, cost, gain, kinds, x, y, dT, vx, vy, heading, chillT, S, tUsed: steps * o.DT };
}

/* 12/13 少苏定：撞上的路没有“活多久”可言，整条作废（0 分），不再只折尾巴。 */
function pathScore(q, o) {
  if (q && q.hit) return 0;
  return (o.K_RATE || 0) * (q.dT || 0) + (q.gain || 0);
}

/* 站着不动能活多少秒：和路径同一套积分器（位置固定、子弹照样推进、每步 0.05s）。
   把握的绝对项不再用“脚下危险度×2.5”这种拼出来的量，改成和选路同量纲的 ΔT。 */
function standDT(idx, p, o) {
  const steps = Math.max(1, Math.round(o.T_MAX / o.DT));
  let S = 0, T = 0;
  for (let k = 1; k <= steps; k++) {
    const d = danger(idx, p.x, p.y, k * o.DT);
    S += d * o.DT;
    T += Math.exp(-o.KAPPA * S) * o.DT;
  }
  return T;
}



function itemIndex(it) {
  if (typeof it.kind === 'string') { const k = ITEM_KINDS.indexOf(it.kind); if (k >= 0) return k; }
  const key = String(it.kind != null ? it.kind : (it.id != null ? it.id : ''));
  let h = 0; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h % 8;
}
function hpFrac(s) { const p = s.player; return (p && p.maxHp) ? p.hp / p.maxHp : 1; }
function density(s) { let n = 0; for (const e of (s.enemies || [])) if (dist2(e.x, e.y, s.player.x, s.player.y) <= 400 * 400) n++; return n; }
function bucketOf(s) {
  const h = hpFrac(s), d = density(s);
  const hi = h < 0.3 ? 0 : (h < 0.6 ? 1 : 2);
  const di = d <= 1 ? 0 : (d <= 3 ? 1 : 2);
  return hi * 3 + di;
}
function hardOK(s, k) {
  if (k === 1) return hpFrac(s) < 0.35;                       // 血 < 35%：治疗
  if (k === 2) {                                              // 被围且炸弹能清 ≥3 个
    let near = 0;
    for (const e of (s.enemies || [])) if (dist2(e.x, e.y, s.player.x, s.player.y) <= 250 * 250) near++;
    return near >= 3;
  }
  if (k === 3) return hpFrac(s) < 0.5 && density(s) >= 1;     // 血 < 50% 且 400px 内有怪：铁皮（未成熟兜底）
  return false;
}
/* 磁铁（12/09 少苏定）：不看分数、不进表；把握低且周围能吸的道具够多才用。
   满槽时“未拥有的消耗品”吸不动（game.js 同款规则），所以计数要把它们排除。*/
const MAGNET_K = ITEM_KINDS.indexOf('magnet');
function magnetOK(s, idx, kz) {
  const o = (idx && idx.o) || O;
  const T = (o.MAGNET_C != null) ? o.MAGNET_C : O.MAGNET_C;
  if (!kz || !(kz.bawo < T)) return false;
  const p = s.player; if (!p) return false;
  const R = (o.MAGNET_R != null) ? o.MAGNET_R : O.MAGNET_R;
  const R2 = R * R;
  const inv = s.inventory || [];
  const slots = (idx && idx.invSlots) || 3;
  const have = new Set(inv.map(it => String(it.kind)));
  let n = 0;
  for (const it of ((idx && idx.items) || [])) {
    if (dist2(it.x, it.y, p.x, p.y) > R2) continue;
    if (it.consumable && !have.has(String(it.kind)) && inv.length >= slots) continue;
    n++;
  }
  return n >= ((o.MAGNET_N != null) ? o.MAGNET_N : O.MAGNET_N);
}
/* 这个道具的效果是否还在生效（用快照里的 buff 剩余时间）。
   铁皮 3 / 狂怒 5 / 手电 6；治疗只在掉血时算有用。 */
function effectActive(s, k) {
  const st = (s && s.stats) || {};
  if (k === 3) return (st.ironSkin || 0) > 0.2;
  if (k === 5) return (st.rampage || 0) > 0.2;
  if (k === 6) return (st.torch || 0) > 0.2;
  if (k === 1) { const p = (s && s.player) || {}; return (p.hp || 0) >= (p.maxHp || 1) - 0.5; }
  return false;
}
/* ---- 铁皮价值表（12/14 少苏特批）----
   记录器给的是 blockedWin（铁皮单独挡下的伤害）与 preDmg/preSpan（用前毛掉血）。
   折秒 = 挡下的伤害 ÷ 用前受伤率；没受伤率就没法折秒（返回 null，不进表）。 */
function ironRateOf(rec) {
  if (rec.preDmg != null && (rec.preSpan || 0) >= 5) return Math.max(0, rec.preDmg / rec.preSpan);
  const w = rec.window || 30;
  const tot = (rec.dmgWin || 0) + (rec.blockedWin || 0);
  return (w > 0) ? tot / w : 0;
}
function ironSampleSec(rec) {
  if (!rec || rec.kind !== 'ironskin' || rec.crossRun || rec.forcedSwap) return null;
  if (rec.blockedWin == null) return null;
  const r = ironRateOf(rec);
  if (!(r > 0)) return null;
  const sec = Math.min(rec.window || 30, Math.max(0, rec.blockedWin / r));
  return isFinite(sec) ? sec : null;
}
function ingestSamples(list) {
  IRON_TABLE.n = 0; IRON_TABLE.sum = 0;
  if (Array.isArray(list)) {
    for (const rec of list) {
      const sec = ironSampleSec(rec);
      if (sec == null) continue;
      IRON_TABLE.n += 1; IRON_TABLE.sum += sec;
    }
  }
  return { n: IRON_TABLE.n, mean: IRON_TABLE.n ? IRON_TABLE.sum / IRON_TABLE.n : null };
}
function ironValueSec() {
  return (IRON_TABLE.sum + M_PRIOR * IRON_PRIOR_SEC) / (IRON_TABLE.n + M_PRIOR);
}
function pickItem(s, idx, kz) {
  const inv = (s.inventory || []).filter(it => it && it.consumable !== false);
  if (!inv.length) return null;
  const b = bucketOf(s);
  const have = new Set(inv.map(itemIndex));
  const invFull = !!(s.invSlots && inv.length >= s.invSlots);
  let bestK = -1, bestV = THETA;
  for (const k of have) {
    if (k === IRON_K) continue;                 // 铁皮单算，见循环后
    if (k === MAGNET_K && magnetOK(s, idx, kz)) return { k, b, why: 'magnet' };
    /* 效果还在（或满血喝药）就不重复用；背包满时放行——那是“腾槽”把余量用光 */
    if (!invFull && effectActive(s, k)) continue;
    const c = LEARN[b * 8 + k];
    if (c.n < N_COLD) {
      // 未成熟：只认硬规则；硬规则不成立就不许用（否则先验会直接越过门槛）
      if (hardOK(s, k)) return { k, b, why: 'hard' };
      continue;
    }
    const prior = ITEM_PRIOR[k] * PRIOR_SCALE;
    const v = (c.sum + M_PRIOR * prior) / (c.n + M_PRIOR);
    if (v > bestV) { bestV = v; bestK = k; }
  }
  /* 铁皮（12/14 特批）：成熟后按“挡下伤害 ÷ 用前受伤率 = 秒”过门槛才用；未成熟只认硬规则 */
  if (have.has(IRON_K) && (invFull || !effectActive(s, IRON_K))) {
    if (IRON_TABLE.n < N_COLD) {
      if (hardOK(s, IRON_K)) return { k: IRON_K, b, why: 'hard' };
    } else if (density(s) >= 1) {
      const sec = ironValueSec();
      if (sec > ITEM_THETA_SEC[IRON_K]) return { k: IRON_K, b, why: 'iron', v: sec };
    }
  }
  return bestK >= 0 ? { k: bestK, b, why: 'table', v: bestV } : null;
}

/* 腾格子（12/09 少苏定）：背包满、目标消耗品又没拥有时，能不能用掉手上最便宜的一件去换它。
   比较全用“分”：新道具值多少 vs 手上那件现在用掉的代价（保守按“现在用＝0 收益”，只看它值多少）。
   返回 null 表示不值得换；返回 {k,...} 表示用掉第 k 件。 */
function swapChoice(s, idx, dest, o) {
  if (!dest || !dest.item) return null;
  const inv = (s.inventory || []).filter(it => it && it.consumable !== false);
  const slots = s.invSlots || 3;
  if (inv.length < slots) return null;                       // 没满，不需要腾
  const it = (idx.items || []).find(x => dest.itId != null && String(x.id) === String(dest.itId));
  if (!it || !it.consumable) return null;                    // 永久道具可叠、不占格
  const kNew = itemIndex(it);
  if (kNew < 0) return null;
  const have = new Set(inv.map(itemIndex));
  if (have.has(kNew)) return null;                           // 已有同类，可叠，不必腾
  const p = s.player || {};
  if (Math.hypot(it.x - p.x, it.y - p.y) > ((o.SWAP_D != null) ? o.SWAP_D : O.SWAP_D)) return null;
  const KR = (o && o.K_RATE) || O.K_RATE;
  const vNew = itemValue(it, o);
  let pick = -1, cost = Infinity;
  for (const k of have) {
    if (k < 0) continue;
    const keep = (ITEM_THETA_SEC[k] || 3) * KR;              // 手上这件“留着”的分值
    if (keep < cost) { cost = keep; pick = k; }
  }
  if (pick < 0 || !(vNew > cost)) return null;
  return { k: pick, why: 'swap', v: vNew - cost, vNew, cost };
}
function settlePending(tNow, cost) {
  for (let i = PENDING.length - 1; i >= 0; i--) {
    const q = PENDING[i];
    if (tNow - q.t < 0.2) continue;
    const delta = (q.cost - cost) / Math.max(0.5, Math.abs(q.cost));
    const cell = LEARN[q.b * 8 + q.k];
    cell.n += 1;
    cell.sum += Math.max(-1, Math.min(1, delta));
    PENDING.splice(i, 1);
  }
}

/* ---------- C 项：攻击评分 = ΔD / t_kill ---------- */
/* 攻击专用的几何接近度：敌人半径 r 内 d=1，r→K2·r 线性降到 0，外面为 0；
   威胁值取 e^(K·d) − 1（减 1 让“没威胁”贡献 0）。*/
function sharesAlong(idx, path) {
  const n = idx.enemies.length, acc = new Array(n).fill(0);
  const K2 = idx.o.K2, K = idx.o.K;
  for (let i = 1; i < path.length; i++) {
    const pt = path[i];
    for (let j = 0; j < n; j++) {
      const e = idx.enemies[j];
      const rr = e.r || 14;
      const R2 = K2 * rr;
      const dist = Math.hypot(pt.x - e.x, pt.y - e.y);
      if (dist >= R2) continue;
      const d = dist <= rr ? 1 : (R2 - dist) / (R2 - rr);
      acc[j] += (Math.exp(K * d) - 1) * idx.o.DT;
    }
  }
  return acc;
}
/* 单个敌人在某个假想位置上的“沿途威胁积分” —— 用于算击退后 ΔD */
function sharesOne(idx, path, e, ox, oy) {
  const K2 = idx.o.K2, K = idx.o.K;
  const rr = e.r || 14;
  const R2 = K2 * rr;
  let acc = 0;
  for (let i = 1; i < path.length; i++) {
    const pt = path[i];
    const dist = Math.hypot(pt.x - ox, pt.y - oy);
    if (dist >= R2) continue;
    const d = dist <= rr ? 1 : (R2 - dist) / (R2 - rr);
    acc += (Math.exp(K * d) - 1) * idx.o.DT;
  }
  return acc;
}

let LAST_AIM_DIR = { x: 1, y: 0 };

function dmgOf(snap, o) {
  const b = snap.build || {};
  const opt = o || O;
  const single = (opt.DMG_REAL > 0) ? opt.DMG_REAL : (6 + 3 * (b.bullet || 0) + 6 * (b.volt || 0));
  const mult = 1 + 0.08 * (b.scroll || 0);
  return { dps: (single / (opt.FIRE_CD || 0.125)) * mult * 0.9, single, mult };
}
/* ---------- 弹道反推：视野里没有敌人时，用弹幕的反向射线做最小二乘交汇，推射手方位 ---------- */
function inferFromBullets(snap) {
  const p = snap.player;
  const bs = (snap.enemyBullets || []).filter(b => b && (b.vx || b.vy) &&
    Math.hypot(b.x - p.x, b.y - p.y) < 1200);      // 只用离得近的子弹（近似“新打的”，旧弹不参与）
  if (bs.length < 3) return null;
  const rs = bs.map(b => {
    const sp = Math.hypot(b.vx, b.vy) || 1;
    return { ox: b.x, oy: b.y, dx: -b.vx / sp, dy: -b.vy / sp };   // 逆行方向 = 射手方向
  });
  // 成对求交 → 用“有多少条射线真的穿过这个点”来投票（支持度），避免多射手混弹被平均掉
  let best = null;
  for (let i = 0; i < rs.length; i++) {
    for (let j = i + 1; j < rs.length; j++) {
      const a = rs[i], c = rs[j];
      const den = a.dx * c.dy - a.dy * c.dx;
      if (Math.abs(den) < 1e-3) continue;                  // 严格平行，无交点
      const t = ((c.ox - a.ox) * c.dy - (c.oy - a.oy) * c.dx) / den;
      const u = ((c.ox - a.ox) * a.dy - (c.oy - a.oy) * a.dx) / den;
      if (t <= 0 || u <= 0) continue;                      // 交点必须在两颗子弹后方
      const x = a.ox + a.dx * t, y = a.oy + a.dy * t;
      if (Math.hypot(x - p.x, y - p.y) > 2200) continue;
      let sup = 0, err = 0;
      for (const r of rs) {
        const tt = (x - r.ox) * r.dx + (y - r.oy) * r.dy;
        const px = x - r.ox - tt * r.dx, py = y - r.oy - tt * r.dy;
        const d2 = px * px + py * py;
        if (tt > 0 && d2 < 4900) { sup++; err += d2; }     // 70px 内算“这条射线穿过它”
      }
      if (sup < 3) continue;
      const rms = Math.sqrt(err / sup);
      if (!best || sup > best.sup || (sup === best.sup && rms < best.rms)) best = { x, y, sup, rms };
    }
  }
  if (!best || best.rms > 120) return null;
  return { x: best.x, y: best.y, n: best.sup, rms: best.rms };
}

function pickAim(snap, idx, path) {
  const sh = sharesAlong(idx, path);
  const { dps } = dmgOf(snap, idx.o);
  const p = snap.player, view = snap.view || { w: 2286, h: 1286 };
  // 击退项（12/06 少苏定）：ΔD击杀/t_kill + ΔD击退×每秒命中次数
  const kb = idx.knock || { force: 60, scale: 750, dur: 0.4, mult: 1 };
  const v0 = Math.sqrt(Math.max(0, (kb.force || 60) * (kb.mult || 1) * (kb.scale || 750)));
  const hitsPerSec = 1 / Math.max(0.03, idx.o.FIRE_CD || 0.125);
  let best = null;
  for (let j = 0; j < idx.enemies.length; j++) {
    const e = idx.enemies[j];
    if (Math.abs(e.x - p.x) > view.w / 2 || Math.abs(e.y - p.y) > view.h / 2) continue; // 只打视野内的
    const hp = e.hp || 20;
    const tk = Math.max(0.05, hp / dps);
    const dist = Math.hypot(e.x - p.x, e.y - p.y);
    // 击退位移：v0·(1−抗性)，线性衰减 → 位移 = v0·T/2；方向沿“玩家→敌人”径向外推
    let knockDD = 0;
    const kres = e.kb || 0;
    if (v0 > 0 && kres < 1 && dist > 1e-6) {
      const disp = v0 * (1 - kres) * (kb.dur || 0.4) / 2;
      const px = e.x + (e.x - p.x) / dist * disp;
      const py = e.y + (e.y - p.y) / dist * disp;
      knockDD = Math.max(0, sh[j] - sharesOne(idx, path, e, px, py));
    }
    const sc = sh[j] / tk + knockDD * hitsPerSec;
    // 并列取近（12/04 少苏批准的技术修）：分高者胜，分数相同取离玩家近的
    if (!best || sc > best.score + 1e-9 || (Math.abs(sc - best.score) <= 1e-9 && dist < best.dist)) {
      best = { x: e.x, y: e.y, i: j, id: (e.id != null ? e.id : null), score: sc, dD: sh[j], knockDD, tk, dist };
    }
  }
  if (!best) {
    // 视野里没有敌人：先用弹幕反推射手方位，朝“推理出来的位置”开火（少苏 12/04 要求）
    const inf = inferFromBullets(snap);
    if (inf) return { x: inf.x, y: inf.y, score: 0, dD: 0, tk: 0, inferred: true, n: inf.n };
    // 兜底：默认保持上一帧朝向（只对视野内反应）；实验可开回“打视野外最近敌”
    const ENV = (typeof process !== 'undefined' && process.env) || {};
    if (ENV.ZR_OFFSCREEN !== '0') {
      let near = null, nd = Infinity;
      for (const e of idx.enemies) {
        const d = dist2(e.x, e.y, p.x, p.y);
        if (d < nd) { nd = d; near = e; }
      }
      if (near) { best = { x: near.x, y: near.y, score: 0, dD: 0, tk: 0, fallback: true }; return best; }
    }
    best = { x: p.x + LAST_AIM_DIR.x * 200, y: p.y + LAST_AIM_DIR.y * 200, score: 0, dD: 0, tk: 0, fallback: true };
    return best;
  }
  // 提前量（少苏 12/04 批准）：按玩家弹速迭代两轮，瞄“到达时的位置”
  const ENV2 = (typeof process !== 'undefined' && process.env) || {};
  if (ENV2.ZR_LEAD !== '0') {
    const sp = (idx.o && idx.o.BULLET_SPEED) || 980;
    let tx = best.x - p.x, ty = best.y - p.y;
    for (let k = 0; k < 2; k++) {
      const t = Math.hypot(tx, ty) / sp;
      const e = idx.enemies[best.i === undefined ? 0 : best.i];
      tx = (e ? e.x - p.x : best.x - p.x) + (e ? (e.vx || 0) * t : 0);
      ty = (e ? e.y - p.y : best.y - p.y) + (e ? (e.vy || 0) * t : 0);
    }
    const L = Math.hypot(tx, ty) || 1;
    best.x = p.x + tx; best.y = p.y + ty;
    LAST_AIM_DIR = { x: tx / L, y: ty / L };
  }
  return best;
}

/** 每帧刷新瞄准点（12/10 少苏问“雪花精为什么打不中”后补）：主意识 5Hz 只选目标，
 *  枪 8 发/秒却一直朝同一旧点打——目标 300px/s 时 0.2 秒就偏出 60px。
 *  这里按目标 id 认人（敌人数组会随死亡移位），用最新位置/速度重算提前量。*/
function aimAt(snap, aim) {
  if (!aim) return null;
  if (aim.id == null) return aim;                       // 反推射手/兜底方向：没有实体可刷新
  const es = snap.enemies || [];
  let e = null;
  for (let i = 0; i < es.length; i++) { if (es[i] && es[i].id === aim.id) { e = es[i]; break; } }
  if (!e) return aim;                                  // 目标已死：按旧点再打一帧，等下一次 5Hz 重选
  const p = snap.player || { x: 0, y: 0 };
  const st = snap.stats || {};
  const sp = (st.bulletSpeed > 0) ? st.bulletSpeed : ((snap.o && snap.o.BULLET_SPEED) || 900);
  const lp = leadPoint(p, e, sp);
  LAST_AIM_DIR = { x: lp.dx, y: lp.dy };
  return { x: lp.x, y: lp.y, i: aim.i, id: aim.id, score: aim.score, dD: aim.dD, tk: aim.tk, dist: aim.dist };
}

/** 追及点：解 |r + v·t| = sp·t，取最小正根（目标比子弹快时退回两轮线性） */
function leadPoint(p, e, sp) {
  const rx = e.x - p.x, ry = e.y - p.y;
  const vx = e.vx || 0, vy = e.vy || 0;
  const a = vx * vx + vy * vy - sp * sp;
  const b = 2 * (rx * vx + ry * vy);
  const c = rx * rx + ry * ry;
  let t = -1;
  if (Math.abs(a) < 1e-6) { if (Math.abs(b) > 1e-6) t = -c / b; }
  else {
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      const cands = [(-b - sq) / (2 * a), (-b + sq) / (2 * a)].filter(v => v > 1e-6 && isFinite(v)).sort((x, y) => x - y);
      if (cands.length) t = cands[0];
    }
  }
  if (!(t > 0)) {
    let tx = rx, ty = ry;
    for (let k = 0; k < 2; k++) { const tt = Math.hypot(tx, ty) / sp; tx = rx + vx * tt; ty = ry + vy * tt; }
    const L = Math.hypot(tx, ty) || 1;
    return { x: p.x + tx, y: p.y + ty, dx: tx / L, dy: ty / L };
  }
  const dx = rx + vx * t, dy = ry + vy * t;
  const L = Math.hypot(dx, dy) || 1;
  return { x: p.x + dx, y: p.y + dy, dx: dx / L, dy: dy / L };
}

function plan(snap, opt) {
  const t0 = Date.now();
  // 必须先清跨局状态，再建索引：否则新局第一帧会拿上一局的道具记忆/路径走一步
  if (snap && snap.player) resetIfNewRun(snap);
  const idx = makeIndex(snap, opt);
  const o = idx.o;
  const p = snap.player;
  /* 校准用：把"脚下此刻的危险度"挂回快照，供真机统计积分暴露（不参与决策） */
  try { snap.__Dself = danger(idx, p.x, p.y); } catch (e) { snap.__Dself = null; }

  if (!snap.playing || !p) return { move: { x: 0, y: 0 }, target: null, c: 1, path: [], ms: 0, aim: null, attack: true, useItem: null, explain: {} };
  // 安全度图铺满整个视野；脚下安全按“未来 1 秒的危险积分”算，不再用局部阈
  const map = buildMap(snap, idx);
  // 脚下安全按“未来 1 秒的危险积分”算；没有道具时才需要判站桩
  const feet = idx.items.length === 0 ? feetIntegral(snap, idx, 1.0) : 99;
  if (_holding) {
    // 停算期间也要看脚下：安全回升到 RESUME_C 以下就恢复
    const cHold = clamp01(1 - mapAt(map, p.x, p.y));
    _lastC = cHold;
    if (cHold < o.RESUME_C) _holding = false;
    else return { move: { x: 0, y: 0 }, target: null, c: cHold, path: [], ms: 0, aim: null, attack: true, useItem: null, explain: { hold: true } };
  }
  if (feet <= o.STILL_INT) {
    const c0 = clamp01(1 - mapAt(map, p.x, p.y));
    _lastC = c0;
    return { move: { x: 0, y: 0 }, target: null, c: c0, path: [], ms: 0, aim: null, attack: true, useItem: null, explain: { skip: "safe-still", feet, mapMin: map.min, mapMean: map.mean } };
  }

  const blocks = buildBlocks(snap, idx, map);
  const dests = pickDestinations(blocks, p, o, idx);
  // 二级印象层只算一次：72 格 × 5° 存活度，每个目的点再按“存活度 + 引力”挑撒种方向
  const cells = dests.length ? buildSectors(snap, idx) : null;
  const useSector = !(typeof process !== "undefined" && process.env && process.env.ZR_SEED_FAN === "1");

  let best = null;
  let seeds = 0;
  const hitCands = [];   // 会撞的候选：只在所有目的点都没有干净路时兜底，比谁撑得久（t_hit）
  const cands = [];      // 甲++ 承诺带：所有可用候选（目的点 + 它的最优路径 + 分数）
  for (const d of dests) {
    const base = Math.atan2(d.y - p.y, d.x - p.x);
    const paths = [];
    const partial = [];
    const angs = (cells && useSector) ? seedAngles(cells, d, p, o) : [];
    for (let i = 0; i < o.N_SEED; i++) {
      const off = (i - (o.N_SEED - 1) / 2) * (7 * Math.PI / 180);
      const r = grow(snap, idx, d, angs.length ? angs[i % angs.length] : base + off);
      seeds++;
      if (r.arrived) paths.push(r);
      else if (r.hit) hitCands.push({ d, r });          // 撞上的路不参与正常比较
      else if (d.item || d.waypoint) partial.push(r);
    }
    // 技术兜底：道具目标若这一程没有一条“抵达”，仍按最接近的一条走（必须朝道具去，不能原地不动）
    if (!paths.length && (d.item || d.waypoint)) paths.push(...partial.filter(r => r.path.length > 1));
    if (!paths.length) continue;
    // 统一到最终积分（12/06 少苏定）：候选比“往后还能活多少秒” ΔT 与沿途道具折分之和。
    // 12/10 起 gain 已折成分（value × e^(−κS)），不再是旧口径的件数。
    const sc0 = (q) => (o.SCORE === 'old') ? (q.dT || 0) : pathScore(q, o);
    let win = null;
    for (const q of paths) if (!win || sc0(q) > sc0(win)) win = q;
    if (!win) continue;
    let ideal, better;
    if (o.SCORE === 'old') {
      // A/B 用：旧口径（目的点安全 + 路径评分 + 道具评分）
      const pathScore0 = 1 / (1 + win.cost);
      const budget = win.cost + (1 - d.goal) * 0.2;
      const baseItem = win.gain > 0 ? win.gain / (win.gain + budget) : 0;
      let aMax = 0;
      for (const k of (win.kinds || [])) aMax = Math.max(aMax, (o.ITEM_ALPHA && o.ITEM_ALPHA[k]) || 1);
      ideal = d.goal + pathScore0 + baseItem * (aMax || 1);
      better = !best || ideal > best.ideal;
    } else {
      // 最终积分口径：K × ΔT + 沿途道具折分；目的地是道具时再加它本身的价值（甲++）
      // ——这样“绕路去拿”与“顺路拿”用同一把尺子比，不值就放弃，而不是“有道具就必须去”。
      ideal = pathScore(win, o) + (d.item ? (d.itemValue || 0) : 0);
      cands.push({ d, win, ideal, key: goalKeyOf(d) });
      const tol = Math.max(1e-9, Math.abs(best ? best.ideal : ideal) * 1e-3);
      better = !best || (ideal > best.ideal + tol) ||
        (Math.abs(ideal - best.ideal) <= tol && win.cost < best.win.cost);
    }
    if (better) best = { d, win, ideal };
  }
  /* 甲++ 承诺带（12/13 少苏定）：5Hz 每帧重算，若目的点按微小分差来回换，方向就会抖。
     上一个目的点仍可用、且分数在最优的 GOAL_BAND 以内，就继续用它。 */
  if (best && !best.hitFallback && _goalKey && cands.length > 1) {
    const keep = cands.find(k => k.key === _goalKey);
    if (keep && keep.ideal >= best.ideal * (1 - (o.GOAL_BAND != null ? o.GOAL_BAND : 0.02))) {
      best = { d: keep.d, win: keep.win, ideal: keep.ideal };
    }
  }
  /* 全堵死：没有一条干净路能抵达任何目的点。不退化成“站桩”，按 t_hit 最长挑一条，
     并在把握里用 1−t_hit/T_MAX 表达“撑得久 = 相对有把握”。 */
  if (!best && hitCands.length) {
    let hw = null;
    for (const it of hitCands) if (!hw || (it.r.tHit || 0) > (hw.r.tHit || 0)) hw = it;
    best = { d: hw.d, win: hw.r, ideal: 0, hitFallback: true };
  }
  if (best && !best.hitFallback) _goalKey = goalKeyOf(best.d);

  const ms = Date.now() - t0;
  if (!best) {
    _lastC = 1;
    return { move: { x: 0, y: 0 }, target: null, c: 1, path: [], ms, aim: null, attack: true, useItem: null, explain: { blocks: blocks.length, dests: dests.length, itemDests: dests.filter(dd => dd.item || dd.waypoint).length, seeds, none: true } };
  }

  const w = best.win;
  if (!best.hitFallback) settlePending(snap.t || 0, w.cost);   // 撞路只用来撑时间，不能拿去喂养道具经验
  const aim = pickAim(snap, idx, w.path);
  // 12/13 少苏定：前瞻不短于决策周期（0.2s）。原来只读 0.15s 后的 path[3]，在掉头路的第一段
  // 仍朝外——每 0.2 秒重规划一次，就等于每 0.2 秒重新决定“继续朝外”，车越跑越远（11px→577px）。
  // 取 0.25s 让执行端至少走完掉头的前一段；路径更短时自然退到末点。
  const ahead = Math.min(Math.max(3, Math.round(0.25 / (o.DT || 0.05))), w.path.length - 1);
  let nxt = w.path[ahead] || w.path[0];
  // 12/11 少苏定（道具当穿过点）：路径越接近道具越短，末段的 path[3] 会缩到转弯半径以内，
  // 纯追踪只能绕着它画圈。目的地是道具、且它已进入前瞻距离时，直接把 carrot 放在道具中心，
  // 让方向持续指向它、从它身上穿过去；拾取仍由游戏 30px 判定完成。
  if (best.d && best.d.item) {
    const dd = Math.hypot(best.d.x - p.x, best.d.y - p.y);
    const look = 3 * o.SPEED * o.DT;
    if (dd > 1 && dd <= look) nxt = { x: best.d.x, y: best.d.y };
  }
  const move = norm(nxt.x - p.x, nxt.y - p.y);
  // 把握与选路共用一把尺子（12/13 少苏定）：绝对项 = 这条路比站着不动多活多少秒。
  // 站着不动用同一套积分器跑 2.5 秒，不再拿“脚下危险度 × 时间”拼一个不同量纲的数。
  const winHit = !!best.hitFallback;
  const dTStill = standDT(idx, p, o);
  const dTWin = w.dT || 0;
  const absGood = winHit ? 0 : clamp01(dTWin / (dTWin + dTStill + 1e-9));
  // 把握三项（12/08 少苏原设计）：绝好 + 稳定度 + 方向跟随度，三项进参数向量
  const st2 = _stabilityAndFollow(snap, w.path, p);
  let 把握, c;
  if (winHit) {
    // 全堵死：没有“活多久”可积分，只有撑多久；t_hit 越长越有把握（少苏原话：先争取时间找突破口）
    const th = Math.max(0, Math.min(o.T_MAX, w.tHit || 0));
    把握 = clamp01(th / o.T_MAX);
    c = clamp01(1 - 把握);
  } else {
    const xb = o.W_POS * absGood + o.W_STAB * st2.stab + o.W_FOLLOW * st2.follow;
    把握 = 1 / (1 + Math.exp(-o.SIG_K * (xb - 0.5)));
    c = clamp01(1 - 把握);
  }
  // 磁铁要用把握：持有时由这两条规则决定用不用，不进经验表（12/09 少苏定）
  let itemPick = pickItem(snap, idx, { bawo: 把握 });
  // 腾格子（12/09 少苏定）：目标是拿不到的消耗品时，比“它的价值”与“手上最便宜那件的价值”，
  // 值得就用掉手上那件腾出格子——用掉的收益保守按 0 计，只看它本来值多少
  let swap = null;
  if (!itemPick) {
    swap = swapChoice(snap, idx, best.d, o);
    if (swap) itemPick = { k: swap.k, b: bucketOf(snap), why: 'swap' };
  }
  if (itemPick && itemPick.k !== IRON_K) PENDING.push({ k: itemPick.k, b: itemPick.b, t: snap.t || 0, cost: w.cost });
  const useItem = itemPick ? { k: itemPick.k, kind: ITEM_KINDS[itemPick.k], b: itemPick.b, why: itemPick.why, v: (swap ? swap.v : itemPick.v), swap: swap } : null;
  _lastC = c;
  // 全堵死时主意识不能停算：停算=丢方向，等于把最后一点主动权交给潜意识。
  if (c >= o.HOLD_C && !winHit) _holding = true;

  return {
    move,
    target: { x: best.d.x, y: best.d.y },
    c,
    path: w.path,
    ms,
    aim,
    attack: true,
    useItem,
    explain: {
      blocks: blocks.length,
      dests: dests.length,
      itemDests: dests.filter(dd => dd.item || dd.waypoint).length,
      itemChosen: !!(best.d && (best.d.item || best.d.waypoint)),
      itemMem: idx.items.filter(i => i.mem).length,
      itemSeen: idx.itemsSeen,
      seeds,
      ideal: best.ideal,
      goal: best.d.goal,
      goalKey: _goalKey,
      goalItemValue: (best.d && best.d.item) ? (best.d.itemValue || 0) : 0,
      dT: w.dT,
      cost: w.cost,
      gain: w.gain,
      abs: absGood, stab: st2.stab, follow: st2.follow, dTStill,
      swap: swap ? { from: ITEM_KINDS[swap.k], gain: +Number(swap.v).toFixed(0) } : null,
      arrived: w.arrived,
      hit: winHit, tHit: winHit ? w.tHit : null
    }
  };
}

module.exports = { DEFAULTS: O, plan, aimAt, ITEM_THETA_SEC, PERM_ITEMS, kRate, itemValue, permValue, makeIndex, safety, safetyAt, enemyAt, fieldCfg, fieldHit, fieldDeathT, danger, dangerInfo, standDT, selfDanger, worldDeltaT, frostHit, buildMap, mapAt, buildBlocks, pickDestinations, goalKeyOf, grow, pathScore, inferFromBullets, magnetOK, swapChoice, canTake, ingestSamples, ironSampleSec, ironValueSec, itemMem: () => _IMEM.map(m => ({ kind: m.kind, x: m.x, y: m.y, seen: m.seen })), resetItemMem: () => { _IMEM.length = 0; _lastT = 0; _lastScore = 0; }, resetGoal: () => { _goalKey = null; } };

};
__defs["brain/trainer.js"] = function (module, exports, require) {
/* ============================================================
 * brain/trainer.js —— 真机自训练（第一步：潜意识策略梯度）
 *
 * 奖励＝积分。每局结束按“击杀窗口”给每个决策分配 advantage，
 * 对 Sub 的 move 两个输出做一步 REINFORCE（只动这两个输出对应的梯度）。
 * 只在 window.AI.trainStart() 打开时工作；权重存 localStorage，刷新不丢。
 * ============================================================ */
"use strict";

const SIGMA = 0.30;      // 探索角（弧度）
const DECIDE = 0.25;     // 采样间隔（秒），与主意识决策同频
const WINDOW = 3.0;      // 积分归因窗口（秒）
const MAX_RECS = 6000;   // 单局最多记多少条轨迹
const KEY = "ZR_SELF_TRAIN";

function gauss() {
  let u = 0, v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

function create(opts) {
  const sub = opts.sub;
  const storage = opts.storage || null;
  const log = opts.log || function () {};

  let on = false;
  let eps = 0, lastDecide = -1;
  let recs = [];
  let ep = null;              // { t0, scoreMax, wave, dc0 }
  let runs = [];              // 已完成局
  let skipped = 0;            // 强制退出（没死）跳过的局
  let base = 0;               // 积分基线（滑动均值）
  let lastSaveAt = 0;

  function restore() {
    try {
      const raw = storage && storage.getItem(KEY);
      if (!raw) return false;
      const o = JSON.parse(raw);
      if (o && o.sub && o.sub.length === sub.toVector().length) {
        sub.fromVector(o.sub);
        runs = Array.isArray(o.runs) ? o.runs : [];
        base = +o.base || 0;
        lastSaveAt = o.at || 0;
        log("[训练] 已恢复权重：局数 " + runs.length + "，基线积分 " + Math.round(base));
        return true;
      }
    } catch (e) { log("[训练] 恢复失败：" + e.message); }
    return false;
  }

  function save() {
    try {
      if (!storage) return;
      storage.setItem(KEY, JSON.stringify({
        sub: Array.from(sub.toVector()),
        runs: runs.slice(-200),
        base: +base.toFixed(1),
        at: Date.now()
      }));
      lastSaveAt = Date.now();
    } catch (e) { /* 存不下不影响训练 */ }
  }

  function start() {
    if (on) return state();
    restore();
    on = true; eps = 0; lastDecide = -1; recs = []; ep = null;
    log("[训练] 开始：奖励=积分，每局一步策略梯度");
    return state();
  }

  function stop() {
    on = false; eps = 0; recs = []; ep = null;
    save();
    return state();
  }

  function endEpisode(finalScore, dur, wave, died) {
    if (!died) {                       // 强制退出/中途重开：不当作训练样本
      skipped++;
      recs = [];
      log("[训练] 强制退出（未死亡），本局不做样本");
      return;
    }
    const n = recs.length;
    if (n >= 20 && finalScore > 0) {
      /* 1. 每步奖励 = 之后 WINDOW 秒里拿到的积分 */
      const r = new Float64Array(n);
      let j = 0, mean = 0;
      for (let i = 0; i < n; i++) {
        while (j + 1 < n && recs[j + 1].t <= recs[i].t + WINDOW) j++;
        r[i] = Math.max(0, (j >= i ? recs[j].score : finalScore) - recs[i].score);
        mean += r[i];
      }
      mean /= n;
      let sd = 0;
      for (let i = 0; i < n; i++) sd += (r[i] - mean) * (r[i] - mean);
      sd = Math.sqrt(sd / n) + 1;
      /* 2. 一步策略梯度：总步长固定，避免长局把权重推飞 */
      const net = sub.net;
      const lr = 0.08 / Math.max(1, n);
      let updated = 0;
      for (let i = 0; i < n; i++) {
        const adv = clamp((r[i] - mean) / sd, -3, 3);
        if (Math.abs(adv) < 0.15) continue;
        const q = recs[i];
        const a7 = q.y7, a8 = q.y8;
        const r2 = Math.max(0.25, a7 * a7 + a8 * a8);
        const s = -adv * q.ws * q.eps / (SIGMA * SIGMA);
        const grad = new Float32Array(9);
        grad[7] = clamp(s * (-a8 / r2) * (1 - a7 * a7), -1, 1);
        grad[8] = clamp(s * (a7 / r2) * (1 - a8 * a8), -1, 1);
        try { net.backward(q.acts, grad, lr); } catch (e) { break; }
        updated++;
      }
      base = base > 0 ? base * 0.85 + finalScore * 0.15 : finalScore;
      runs.push({ score: +finalScore.toFixed(0), dur: +dur.toFixed(1), wave: wave, steps: n, upd: updated, at: Date.now() });
      if (runs.length > 200) runs = runs.slice(-200);
      save();
      log("[训练] 局结束：积分 " + Math.round(finalScore) + "，时长 " + dur.toFixed(0) + "s，波 " + wave + "，更新 " + updated + " 步");
    }
    recs = [];
  }

  function deathCount() {
    try { return (typeof window !== "undefined" && window.ZR && window.ZR.deathCount) || 0; } catch (e) { return 0; }
  }

  /* 每帧调用：换局检测 + 决策点采样 */
  function tick(s, snap, plan, now, ws) {
    if (!on) return;
    const playing = !!(s && s.playing);
    const score = (s && s.score) || 0;
    if (playing) {
      if (!ep) ep = { t0: now, scoreMax: score, wave: (s && s.wave) || 0, dc0: deathCount() };
      if (score + 1e-6 < ep.scoreMax) {          // 得分回落 = 上一局结束（自动重开不出现 playing=false）
        endEpisode(ep.scoreMax, now - ep.t0, ep.wave, deathCount() > (ep.dc0 || 0));
        ep = { t0: now, scoreMax: score, wave: (s && s.wave) || 0, dc0: deathCount() };
      }
      if (ep) {
        ep.scoreMax = Math.max(ep.scoreMax, score);
        ep.wave = Math.max(ep.wave, (s && s.wave) || 0);
      }
      /* 决策点：采一次探索角，记一条轨迹（同一决策内保持同一角度） */
      if (plan && plan.c != null && now - lastDecide >= DECIDE) {
        lastDecide = now;
        eps = gauss() * SIGMA;
        try {
          const x = sub.lastX;
          if (x) {
            const acts = sub.net.forwardStored(x);
            const y = acts[acts.length - 1];
            recs.push({ acts: acts, y7: y[7], y8: y[8], ws: ws, eps: eps, score: score, t: now - ep.t0 });
            if (recs.length > MAX_RECS) {          // 太长就抽稀，保留下标偶数
              recs = recs.filter(function (_, i) { return (i & 1) === 0; });
            }
          }
        } catch (e) { /* 采样失败不拖垮决策 */ }
      }
    } else if (ep) {
      endEpisode(ep.scoreMax, now - ep.t0, ep.wave, deathCount() > (ep.dc0 || 0));
      ep = null;
    }
  }

  /* 把探索角加在当前移动方向上（训练时才用） */
  function rotate(move) {
    if (!on || !move || !eps) return move;
    const cs = Math.cos(eps), sn = Math.sin(eps);
    return { x: move.x * cs - move.y * sn, y: move.x * sn + move.y * cs };
  }

  function state() {
    const recent = runs.slice(-10).map(function (r) { return r.score; });
    return { on: on, runs: runs.length, skipped: skipped, base: +base.toFixed(0), recent: recent,
             steps: recs.length, sigma: SIGMA, updatedAt: lastSaveAt || null };
  }

  return { start: start, stop: stop, tick: tick, rotate: rotate, state: state, save: save,
           get on() { return on; } };
}

module.exports = { create: create, SIGMA: SIGMA };

};

  var W = {"sub":[1.966221570968628,-0.03285190835595131,-8.703575134277344,-2.641908645629883,-1.5074424743652344,4.207742691040039,-6.424699306488037,-31.7611141204834,-10.844856262207031,3.3159186840057373,6.075815200805664,6.363664627075195,3.8295059204101562,8.689824104309082,7.871103286743164,-0.483650267124176,4.118805408477783,3.7224280834198,1.358856439590454,8.37610912322998,-1.3507243394851685,-3.364499807357788,2.9528331756591797,0.037411537021398544,0.20117779076099396,0.21139374375343323,8.326783180236816,2.0956203937530518,-0.13703471422195435,-7.415256500244141,2.8791134357452393,-0.5283647179603577,-1.1834808588027954,-0.33759769797325134,-17.052391052246094,-58.9962272644043,12.772168159484863,3.181623935699463,7.940617561340332,7.424994468688965,5.606645584106445,8.613923072814941,-1.3836933374404907,2.2210090160369873,-2.2745280265808105,-1.6042463779449463,3.872772693634033,0.7567006349563599,2.841732978820801,-2.051034450531006,2.6320197582244873,-0.27118584513664246,0.26945164799690247,2.5752270221710205,-1.9872777462005615,-0.1957138627767563,-10.030644416809082,-2.7537496089935303,-0.8310537934303284,3.5077273845672607,2.5554420948028564,-23.20895004272461,-89.38961029052734,12.411056518554688,-1.8714886903762817,2.4406769275665283,3.192927837371826,8.909117698669434,5.401604652404785,-3.042419195175171,0.9807479381561279,-2.029205322265625,-0.7010439038276672,0.111830934882164,2.7731378078460693,2.995598793029785,-1.5707252025604248,3.6552140712738037,0.106298066675663,0.024654313921928406,2.1486129760742188,4.707255840301514,-0.20689232647418976,-10.579390525817871,-1.6004749536514282,-11.365151405334473,-11.932291984558105,-11.879414558410645,-37.909889221191406,-13.102360725402832,3.993913412094116,-0.7289863228797913,8.087477684020996,9.22863483428955,15.159531593322754,9.88883113861084,0.4465538561344147,0.9384084939956665,0.49092164635658264,0.7093584537506104,-0.18707814812660217,0.20246073603630066,5.704349040985107,1.8580100536346436,3.7793045043945312,0.0708034560084343,0.04134923964738846,4.777585506439209,0.08092594146728516,-0.18389062583446503,4.259154319763184,1.994215726852417,0.8838258981704712,-1.5871235132217407,-0.4257831871509552,9.238951683044434,45.176692962646484,-9.258073806762695,0.6752755045890808,-1.4412230253219604,-1.3891104459762573,-2.4937353134155273,-3.0293221473693848,2.541414976119995,-1.9280821084976196,-0.49784979224205017,-1.7360246181488037,0.023206453770399094,0.0716475173830986,-0.8085804581642151,-0.31893375515937805,0.338060200214386,0.17712539434432983,-0.06473429501056671,-0.5788999199867249,6.575348854064941,-0.17214225232601166,-13.42115592956543,-13.039437294006348,-7.359827041625977,-12.253705978393555,-13.665021896362305,-37.29384231567383,-24.173891067504883,4.225548267364502,10.330360412597656,7.679855823516846,7.409017086029053,10.119656562805176,15.78183364868164,-0.4943874478340149,4.2898454666137695,3.4859914779663086,-3.338855504989624,3.4422547817230225,3.279104471206665,10.055252075195312,3.987548828125,-4.1282219886779785,0.16919513046741486,-0.15156257152557373,5.247953414916992,0.2178272306919098,-0.13098515570163727,-7.51893424987793,-2.0607752799987793,-0.5841870903968811,0.9318543672561646,1.774401307106018,-14.859320640563965,-79.9288558959961,13.086387634277344,-1.0627946853637695,1.9526044130325317,2.024803638458252,3.9616334438323975,3.2498714923858643,-2.7773783206939697,0.8461740016937256,1.256334900856018,0.603916585445404,-0.05896648392081261,2.1529080867767334,1.0372118949890137,-0.14302437007427216,0.2724156975746155,0.1906605362892151,0.202854722738266,2.0144920349121094,0.7901554703712463,-0.1251072734594345,-7.482954978942871,-3.4615230560302734,0.10786645859479904,1.8725024461746216,0.7927439212799072,-15.789375305175781,-89.26738739013672,15.972306251525879,-2.5851502418518066,2.907275438308716,3.201054334640503,4.321446895599365,5.787522315979004,-2.2919044494628906,0.6518382430076599,0.3418891131877899,2.0848896503448486,1.2968084812164307,1.2309056520462036,-0.85109943151474,1.503836989402771,-0.23812563717365265,-0.24676968157291412,0.20646394789218903,3.3308374881744385,-4.805092811584473,0.203251451253891,9.28506088256836,-1.1304023265838623,2.1042215824127197,-0.6879801750183105,2.4718942642211914,30.37083625793457,16.944435119628906,-4.507807731628418,-9.886332511901855,0.5483444929122925,-0.15367168188095093,-6.5710039138793945,-8.863391876220703,-3.542734146118164,-7.489995956420898,1.9711922407150269,-1.647548794746399,1.5776121616363525,-1.6675225496292114,1.0377262830734253,-4.082070827484131,-3.0710060596466064,-0.06160763278603554,-0.24390944838523865,-11.247186660766602,5.662360191345215,0.1391354650259018,-9.457761764526367,-2.907153367996216,-1.6497899293899536,0.4836976230144501,-3.881303071975708,-35.159061431884766,-24.39175033569336,8.649968147277832,13.59628963470459,2.713179588317871,-0.27438420057296753,7.562880039215088,10.028347969055176,0.5369265675544739,6.067571640014648,1.1191068887710571,0.782138466835022,-1.6887571811676025,3.1446566581726074,0.5824611186981201,4.460599899291992,0.9890636801719666,-0.1326180249452591,-0.05056289583444595,9.857818603515625,-0.8491318225860596,0.027572086080908775,-7.629744052886963,-2.3569483757019043,-0.8520071506500244,1.8659873008728027,0.09617549180984497,-14.747780799865723,-83.12643432617188,13.942032814025879,-1.8599255084991455,3.093398332595825,2.9526381492614746,3.629828453063965,4.973970413208008,-2.793151378631592,1.349867343902588,0.2919630706310272,0.4649278521537781,0.19647696614265442,1.8720362186431885,0.6908978819847107,1.127537488937378,-0.49312669038772583,-0.04761144518852234,-0.06607028096914291,0.9934942126274109,0.46834054589271545,0.09895569831132889,6.517091751098633,2.8426990509033203,0.2480548769235611,-0.9803392291069031,-0.25880539417266846,9.040863037109375,50.46753692626953,-7.630596160888672,1.9352171421051025,-1.4009079933166504,-1.4702922105789185,-3.1114017963409424,-3.5450379848480225,1.273398518562317,-0.6033348441123962,0.0353974886238575,-0.9671117663383484,-1.0068855285644531,-0.928545355796814,-0.13207471370697021,0.20101489126682281,0.2493014633655548,-0.03180870786309242,-0.2672615945339203,-1.5025851726531982,0.14900396764278412,-0.0347246490418911,8.818395614624023,1.7891887426376343,4.280348777770996,0.1007552444934845,3.516396999359131,31.735149383544922,13.114174842834473,-1.707381248474121,-5.344720363616943,-3.6238181591033936,-4.485533714294434,-5.928313255310059,-8.789285659790039,-0.6288314461708069,-6.402894496917725,0.6872619986534119,0.9661945104598999,-2.278238534927368,-1.7045130729675293,0.932697057723999,-5.210236072540283,-0.08490234613418579,0.15869063138961792,-0.14713750779628754,-9.449758529663086,-3.0626413822174072,0.03821725770831108,9.28371810913086,3.2228221893310547,8.904560089111328,5.597649097442627,1.294350028038025,35.23463439941406,59.5526008605957,-13.386507987976074,-5.6315789222717285,-7.052903175354004,-11.136219024658203,-8.232585906982422,-11.378694534301758,-1.8304497003555298,-5.358258247375488,-3.3625614643096924,1.6685131788253784,-2.7125940322875977,-2.4788222312927246,-4.371014595031738,-1.5145829916000366,-0.7044491767883301,0.23312196135520935,0.19476254284381866,-3.7244069576263428,-2.1295604705810547,0.048395786434412,9.103593826293945,1.581984281539917,0.14246150851249695,-0.2289106845855713,-1.7991929054260254,14.754161834716797,75.1360855102539,-13.504234313964844,3.712559461593628,-2.832582712173462,-4.271642208099365,-5.952803134918213,-1.6137382984161377,4.008175849914551,-1.0725734233856201,-1.095452904701233,-0.6579599380493164,-0.24389395117759705,0.04663954675197601,-2.5308637619018555,-0.18581397831439972,-0.3080347776412964,-0.19553332030773163,0.26585152745246887,-1.8538578748703003,-5.802065372467041,-0.12342096120119095,8.737723350524902,4.12978458404541,0.2811117470264435,0.19149397313594818,4.704150676727295,33.640167236328125,17.06405258178711,-2.1148440837860107,-7.170934200286865,-1.9222221374511719,-1.8425097465515137,-4.870792865753174,-10.319330215454102,-3.5995821952819824,-7.555792331695557,4.0215253829956055,-0.7898645997047424,2.566197156906128,-1.9854235649108887,-2.1181704998016357,-4.685255527496338,-1.1522033214569092,0.1589083969593048,-0.20413269102573395,-7.6880011558532715,0.7127071022987366,-0.08206845819950104,5.29799747467041,0.584708571434021,0.9138619899749756,-0.3314787447452545,-0.8851935267448425,8.860427856445312,49.77476119995117,-9.145635604858398,1.3606541156768799,-1.7028508186340332,-2.170010805130005,-3.729919910430908,-1.6590479612350464,2.129296064376831,-0.6276461482048035,-1.1700085401535034,-0.7479135990142822,-0.2393721342086792,-0.5705454349517822,-1.80953049659729,0.51388019323349,-0.3129206895828247,0.1453997939825058,0.16184814274311066,-1.5471463203430176,-0.5382985472679138,-0.005832361988723278,7.938621520996094,1.9972094297409058,0.9102218151092529,-0.463338702917099,-0.9504123330116272,13.413919448852539,82.44390106201172,-10.00020980834961,-0.12120338529348373,-1.5993196964263916,-1.7597640752792358,-4.6399970054626465,-5.08711051940918,2.0752809047698975,-2.0602827072143555,-0.0443519651889801,-1.0913660526275635,-2.1716384887695312,-1.608315110206604,-0.6086937189102173,-0.33076003193855286,0.6781613230705261,0.15565988421440125,-0.05835298076272011,-1.9626572132110596,0.9884950518608093,0.2551376521587372,-7.00211763381958,-0.9535335302352905,-1.320677638053894,1.0497307777404785,0.6894596815109253,-15.397035598754883,-76.99158477783203,7.504964828491211,1.3803467750549316,0.9594822525978088,1.5403645038604736,4.132890701293945,4.309745788574219,-2.08225417137146,1.0317882299423218,0.5883716344833374,2.206559896469116,0.5142952799797058,1.4290891885757446,0.11971547454595566,0.874979555606842,-0.5819023847579956,-0.163323312997818,0.19570158421993256,0.7451915144920349,-0.9536688923835754,-0.03219348192214966,8.930903434753418,3.3544931411743164,2.2797605991363525,-3.1905601024627686,7.231632232666016,33.155487060546875,8.617147445678711,-2.9345431327819824,-9.70803451538086,-5.609555244445801,-2.7377920150756836,-6.66281795501709,-9.509944915771484,2.7125887870788574,-8.19300365447998,-5.810064792633057,-3.023789882659912,-5.975861549377441,-2.128361463546753,3.0481302738189697,-2.1849400997161865,2.0464348793029785,-0.007801270578056574,-0.264415442943573,-8.365097999572754,-0.18040582537651062,-0.14035901427268982,-5.7635650634765625,-2.1781904697418213,-0.20724231004714966,0.6906378269195557,-0.2738094925880432,-11.342559814453125,-45.949703216552734,9.810201644897461,-0.6294155716896057,1.6340415477752686,2.3831779956817627,3.826371192932129,2.423150062561035,-2.4030065536499023,1.0335363149642944,0.6318070292472839,0.6788997054100037,0.9462631344795227,-0.0647970512509346,1.1194664239883423,0.6648669838905334,-0.07701314985752106,-0.18407660722732544,0.16246217489242554,1.7966951131820679,-0.1297609657049179,0.2646946609020233,-6.846310138702393,-0.08694447576999664,0.7085562944412231,0.9931822419166565,1.5436333417892456,-12.02363109588623,-71.58899688720703,5.945268630981445,-0.5987734794616699,0.7468776106834412,0.6234871745109558,4.53659200668335,4.695455551147461,-0.884415864944458,0.9997362494468689,0.1619342863559723,0.6020022630691528,0.9837546348571777,0.8011265397071838,0.5566341876983643,1.7185744047164917,-0.5718283653259277,0.2683843672275543,0.12305033206939697,1.2320218086242676,-1.5131486654281616,0.017892003059387207,7.350337505340576,2.551588296890259,2.008277416229248,-0.5095635056495667,-0.7714200019836426,12.310626983642578,62.3638801574707,-13.206487655639648,2.902055025100708,-4.06142520904541,-3.3261196613311768,-3.808380126953125,-1.7711763381958008,3.2960400581359863,-1.2727251052856445,0.14595185220241547,-0.7456638813018799,-0.17416195571422577,-0.6129767894744873,-2.0380921363830566,0.6861817240715027,-0.13478118181228638,-0.015129578299820423,0.04393180459737778,-2.099473714828491,-4.914501667022705,0.2262103408575058,8.65140438079834,2.7052664756774902,-1.1134617328643799,1.3576236963272095,1.2504163980484009,35.03532791137695,25.805574417114258,-6.432368278503418,-8.763521194458008,-1.4619932174682617,-2.590752124786377,-8.359273910522461,-8.298116683959961,0.584909975528717,-4.240938663482666,0.9084872603416443,3.560743808746338,-0.21275989711284637,-3.066528558731079,-5.432041645050049,-2.7040300369262695,-0.5068559050559998,-0.00725890789180994,0.010911837220191956,-8.988004684448242,3.9629061222076416,-0.04844098165631294,-10.493399620056152,-5.721523761749268,-5.041463375091553,-3.872237205505371,-6.101893901824951,-40.09796905517578,-14.894464492797852,0.9912374019622803,4.703087329864502,4.667070388793945,8.04371452331543,9.147706031799316,10.995584487915039,0.7895479798316956,3.5043234825134277,0.2009112387895584,-2.4006495475769043,4.050911903381348,5.57336950302124,1.883913278579712,1.0065761804580688,0.3281443119049072,0.09899357706308365,0.2328788936138153,7.279536247253418,1.9932531118392944,0.10194620490074158,11.412785530090332,3.246990919113159,-0.14989708364009857,-1.6119722127914429,-1.944313645362854,15.756400108337402,91.76773071289062,-12.95594596862793,0.9079044461250305,-1.9963300228118896,-2.397861957550049,-5.358800411224365,-6.005869388580322,2.105247974395752,-1.034118413925171,-0.06840194761753082,-0.18923738598823547,-1.1373765468597412,-2.144289255142212,-1.8328408002853394,0.14952926337718964,-0.9627527594566345,0.11218676716089249,0.13685865700244904,-2.910022497177124,2.739480495452881,0.10630470514297485,-6.2434515953063965,-2.296933889389038,-2.4803414344787598,-4.827966213226318,2.0044777393341064,-23.98451805114746,-47.89552307128906,14.438464164733887,4.455052852630615,4.90541934967041,5.615619659423828,6.717418670654297,6.70185661315918,-0.37933817505836487,4.621285915374756,2.394221544265747,-1.3378832340240479,-0.16125282645225525,1.3942382335662842,4.397124290466309,1.5692495107650757,0.7390689253807068,0.27094194293022156,0.032239772379398346,3.1288955211639404,-2.4966275691986084,-0.16166836023330688,9.563426971435547,1.8773504495620728,1.7822057008743286,-1.7558743953704834,4.550145149230957,34.070674896240234,10.875773429870605,-2.024096965789795,-4.771848678588867,-3.6076560020446777,-2.910395383834839,-7.0674543380737305,-10.733419418334961,0.2874951958656311,-7.895567893981934,1.786848545074463,1.3957515954971313,-3.2175447940826416,-0.7927514314651489,-1.7895965576171875,-3.2266221046447754,-1.5392879247665405,-0.1653009057044983,0.012435579672455788,-7.531019687652588,4.067079067230225,-0.23649899661540985,-7.5666728019714355,-1.555219292640686,-5.437601566314697,-1.5828895568847656,-0.3483099341392517,-30.14376449584961,-49.59410095214844,14.856380462646484,2.387035846710205,7.290207386016846,8.404389381408691,8.777728080749512,6.393266201019287,-2.7616257667541504,2.7091169357299805,1.3823423385620117,-2.348919153213501,0.4990600645542145,-2.0970873832702637,4.95886754989624,5.144565582275391,1.6198761463165283,0.05138425529003143,-0.23004287481307983,4.59554386138916,1.170223593711853,0.11213061958551407,8.940770149230957,1.064642310142517,1.0041440725326538,-0.9124739170074463,-2.5995583534240723,14.937618255615234,91.85758209228516,-8.26364803314209,0.28984421491622925,-0.8566156625747681,-0.5891038775444031,-5.087641716003418,-5.030482769012451,0.9800744652748108,-0.3342386782169342,-1.75374436378479,-1.547986388206482,-0.6591445803642273,-1.3022289276123047,-0.20577166974544525,-1.3731852769851685,-0.7007242441177368,-0.0738346055150032,0.1853053867816925,-1.4965369701385498,-3.0966806411743164,-0.18746769428253174,8.883448600769043,2.6923155784606934,1.7237422466278076,0.20103806257247925,4.892911434173584,37.314395904541016,11.26712703704834,-4.2643961906433105,-2.123000383377075,-5.0695271492004395,-3.978327512741089,-8.29174518585205,-10.337364196777344,-0.49595949053764343,-3.8757262229919434,1.7389460802078247,0.05093414708971977,-4.153457164764404,-1.9924699068069458,0.2675047516822815,-2.95393705368042,0.24563032388687134,0.016331536695361137,-0.05786736309528351,-7.664118766784668,1.232621669769287,-0.08679337799549103,-10.013296127319336,-1.6094989776611328,-1.606550693511963,0.3166497051715851,-0.940321147441864,-17.34841537475586,-87.86793518066406,13.745610237121582,0.890060305595398,1.8772401809692383,2.448326349258423,6.4985222816467285,5.631761074066162,-2.6065163612365723,0.33028170466423035,0.5141677856445312,0.8575069904327393,1.3780754804611206,2.2817983627319336,2.686371326446533,0.1448255181312561,-1.026346206665039,-0.1724318116903305,0.11281759291887283,2.4350314140319824,8.529121398925781,7.070624828338623,7.071516990661621,12.403326988220215,-2.7864062786102295,13.069530487060547,3.6481926441192627,5.171215057373047,-7.7216715812683105,8.669204711914062,4.232859134674072,-3.0882394313812256,-7.403972625732422,-9.901711463928223,-3.812937021255493,-7.586595058441162,-2.7134101390838623,-5.0306806564331055,4.469057083129883,-7.9081878662109375,3.254056453704834,4.596449851989746,-2.9741365909576416,-8.349325180053711,10.110637664794922,-5.658849716186523,6.8235979080200195,-9.052321434020996,7.776950359344482,-5.061129570007324,-9.19228458404541,6.012776851654053,161.44985961914062,127.50102996826172,195.40138244628906,163.92930603027344,-91.89873504638672,166.57894897460938,163.97576904296875,186.3565216064453,-162.9280548095703,160.89035034179688,179.9760284423828,-94.47102355957031,-158.32518005371094,-151.4549102783203,-165.91583251953125,-163.4232635498047,-96.29241943359375,-177.83778381347656,167.08106994628906,-165.639404296875,90.39685821533203,160.3000946044922,-130.7417755126953,-159.37149047851562,164.9807891845703,-193.2879180908203,116.00157165527344,-166.01437377929688,129.64169311523438,-198.07830810546875,-158.65968322753906,182.57577514648438,0.09226323664188385,-0.03974822536110878,-0.0489111952483654,-0.011734058149158955,0.1289665251970291,-0.14721716940402985,0.07149318605661392,0.09629799425601959,-0.025932177901268005,0.11038068681955338,0.13154789805412292,0.008082032203674316,0.08795749396085739,0.07336512953042984,0.15560951828956604,-0.08734128624200821,-0.037563979625701904,0.13435517251491547,-0.04123090207576752,-0.05526993051171303,0.09132800996303558,0.050421375781297684,0.08328962326049805,0.04962066933512688,-0.029144620522856712,-0.002856961917132139,-0.06579873710870743,0.0676996111869812,-0.009520301595330238,0.11091010272502899,-0.11335501074790955,0.18661446869373322,-0.08219194412231445,0.05918910726904869,0.14650189876556396,-0.22645199298858643,0.00778516149148345,-0.1440526694059372,-0.18585121631622314,-0.011077671311795712,0.16537921130657196,0.11834847927093506,0.0003893966495525092,0.001968103228136897,-0.11535542458295822,-0.05226379632949829,-0.06177206337451935,-0.06214087828993797,0.057005710899829865,0.11893272399902344,0.1932215839624405,0.07073800265789032,-0.11931266635656357,-0.10786419361829758,-0.007729245349764824,0.12213870137929916,0.1871478110551834,-0.05866545811295509,-0.01730933040380478,-0.06992629170417786,0.09115525335073471,-0.1301838904619217,-0.15285749733448029,-0.027957601472735405,0.07717110961675644,0.029333727434277534,-0.14873376488685608,0.08780791610479355,0.15595829486846924,-0.14605334401130676,0.029198219999670982,0.16180187463760376,0.027885301038622856,-0.12390230596065521,0.04855110123753548,-0.05663607269525528,0.047686509788036346,-0.08424053341150284,-0.05403228476643562,-0.10988585650920868,-0.05574064701795578,-0.05244288966059685,0.08623185753822327,0.21460634469985962,0.11164561659097672,-0.017957890406250954,0.0711345449090004,-0.07656428962945938,0.02865769900381565,0.15838105976581573,0.09821683168411255,0.020699093118309975,-0.13432028889656067,0.13281290233135223,-0.16240723431110382,0.06085537001490593,0.00028740742709487677,0.0632246807217598,-0.12004125863313675,0.08489289879798889,-0.017041418701410294,-0.03599322587251663,0.024838712066411972,0.08372914046049118,-0.16402332484722137,0.18146830797195435,-0.06777400523424149,0.018689053133130074,0.09587126225233078,0.049854833632707596,-0.11043494939804077,0.05055834725499153,-0.08012561500072479,0.08084377646446228,0.08266730606555939,0.07390262931585312,-0.03153159096837044,-0.11610646545886993,-0.006072829011827707,0.10289347171783447,-0.05609901621937752,0.05877230688929558,0.02774633653461933,0.014650660566985607,-0.15339882671833038,-0.17310157418251038,-0.08082843571901321,0.014345652423799038,-0.17415888607501984,-0.016977963969111443,-0.050443846732378006,0.1295424848794937,-0.11593373119831085,0.10792665183544159,0.0685507282614708,0.00392922293394804,0.12302553653717041,0.19769088923931122,-0.027209945023059845,0.07054690271615982,-0.10811446607112885,-0.09222570061683655,-0.03937872126698494,-0.06058325618505478,0.12148992717266083,0.025196637958288193,0.08484888076782227,0.12809297442436218,-0.01768612489104271,0.010085669346153736,-0.104901023209095,-0.10943828523159027,-0.10336188226938248,-0.1479259729385376,-0.014350898563861847,0.10742458701133728,0.04595816507935524,0.10240452736616135,0.14148648083209991,-0.17539505660533905,-0.14205597341060638,-0.012466559186577797,0.0636950135231018,-0.16624677181243896,0.06663702428340912,0.16259877383708954,-0.04560708999633789,-0.06490247696638107,-0.051377877593040466,-0.14584217965602875,0.1396809071302414,-0.004872666671872139,-0.13771849870681763,-0.08113136887550354,-0.1528857797384262,-0.16626664996147156,0.0024769578594714403,0.19965259730815887,0.08073769509792328,-0.1257690191268921,-0.04795970395207405,-0.12299063056707382,0.034488704055547714,-0.07575677335262299,-0.1440008133649826,-0.02492895908653736,-0.06159259378910065,0.18172402679920197,-0.016536496579647064,-0.14392369985580444,-0.04789695143699646,-0.028834914788603783,0.006827857345342636,-0.0009583840728737414,0.008859344758093357,-0.0018956777639687061,0.0014011241728439927,-0.0010530002182349563,-0.000024766695787548088,-0.010608237236738205,-0.006761195138096809,-0.004524358082562685,0.0041822693310678005,-0.00034895844873972237,-0.0017950289184227586,-0.004136917181313038,0.0008082591230049729,-0.002147180726751685,0.014239844866096973,0.001302955555729568,0.006977599114179611,0.009726302698254585,-0.016802530735731125,-0.005260624922811985,0.007649420294910669,-0.004894875455647707,0.005580189172178507,0.005758787039667368,0.003778961719945073,-0.008486319333314896,0.004161383491009474,0.018568675965070724,0.0017678498988971114,0.0002754520101007074,-0.02306876704096794,-0.02784809283912182,-0.020303504541516304,-0.175444096326828,-0.07513328641653061,-0.10341663658618927,0.033635783940553665,0.0948261022567749,-0.04615719988942146,-0.04870341718196869,-0.018973490223288536,0.21758964657783508,-0.08449993282556534,-0.17921096086502075,0.04115733504295349,-0.2132049947977066,0.08598818629980087,0.01140441931784153,0.016398318111896515,0.08360570669174194,0.07313819974660873,0.178391233086586,0.07834718376398087,0.1469825953245163,-0.0270104818046093,0.03466779366135597,-0.01679076999425888,-0.20551978051662445,0.02069227211177349,-0.05250018835067749,-0.11606275290250778,-0.01626000553369522,-2.455034017562866,-0.007129380013793707,0.03853215277194977,-0.0860125869512558,0.024073142558336258,0.013287436217069626,0.04867229983210564,-0.025558097288012505,-0.7447308301925659],"main":[3.3119232654571533,0.030805133283138275,0.3491484522819519,-3.1768531799316406,2.8260886669158936,-0.48876118659973145,-9.790140151977539,-0.34930577874183655,0.03696615993976593,-2.2549936771392822,10.457498548566926,1.399999976158142,0.8999999761581421,0.699999988079071,1.100000023841858,-0.35,0.8342687487602234,0.550000011920929,0.44999998807907104,0.550000011920929,0.44999998807907104,0.4000000059604645,0.6361402273178101,0.5],"meta":{"samples":12010,"pSamples":13330,"seconds":"22.0"}};
  var MLP = req("brain/mlp.js").MLP;
  var Sub = req("brain/sub.js").Sub;
  var Main = req("brain/main.js").Main;
  var fuse = req("brain/fuse.js").fuse;
  var fuseMod = req("brain/fuse.js");
  var tributary = req("brain/tributary.js");
  var MODE = "old";   // "old" 旧主意识 / "tri" 引流子主意识（新）

  var sub = new Sub(7);
  var main = new Main(11);
  var WEIGHTS = { sub: false, main: false, meta: (W && W.meta) || null };
  try {
    if (W && W.sub && W.sub.length === sub.toVector().length) { sub.loadJSON({ w: W.sub }); WEIGHTS.sub = true; }
  } catch (e) { console.warn("[AI] 潜意识权重加载失败，用初值", e); }
  try {
    if (W && W.main && W.main.length === main.toVector().length) { main.loadJSON({ w: W.main }); WEIGHTS.main = true; }
    else if (W && W.main) console.warn("[AI] 主意识权重长度 " + W.main.length + " 与当前网络 " + main.toVector().length + " 不符，已跳过（旧格式）");
  } catch (e) { console.warn("[AI] 主意识权重加载失败，用初值", e); }

  /* 真机自训练：只在 AI.trainStart() 后工作，权重存 localStorage */
  var trainer;
  try {
    trainer = req("brain/trainer.js").create({ sub: sub, storage: window.localStorage, log: console.log });
  } catch (e) {
    trainer = { on: false, start: function () {}, stop: function () {}, tick: function () {}, rotate: function (m) { return m; }, state: function () { return { on: false }; } };
    console.warn("[AI] 训练器初始化失败，已禁用自训练", e);
  }

  /* 把征戮的快照补齐成两网认识的格式（没有球就空数组） */
  function adapt(s) {
    var p = s.player || {};
    var hp = typeof p.hp === "number" && isFinite(p.hp) ? p.hp : 100;
    var maxHp = typeof p.maxHp === "number" && p.maxHp > 0 ? p.maxHp : Math.max(100, hp);
    return {
      player: {
        x: p.x || 0, y: p.y || 0, vx: p.vx || 0, vy: p.vy || 0,
        hp: hp, maxHp: maxHp, r: p.r || 14, shield: p.shield || 0
      },
      enemies: (s.enemies || []).map(function (e) {
        return {
          type: String(e.type || "?"), id: (e.id != null ? e.id : null),
          x: e.x || 0, y: e.y || 0,
          vx: e.vx || 0, vy: e.vy || 0, hp: e.hp || 1,
          maxHp: e.maxHp || Math.max(1, e.hp || 1), r: e.r || 16, kb: e.kb || 0,
          ft: (typeof e.ft === "number" ? e.ft : 0), bs: (typeof e.bs === "number" ? e.bs : 0)
        };
      }),
      enemyBullets: (s.enemyBullets || []).map(function (b) {
        return { x: b.x || 0, y: b.y || 0, vx: b.vx || 0, vy: b.vy || 0, r: b.r || 5, damage: (b.damage != null ? b.damage : (b.dmg || 0)), frost: !!b.frost };
      }),
      items: (Array.isArray(s.items) ? s.items : []).filter(function (it) { return it && !it.dead; }),
      /* 麻痹电场（12/14 少苏定：AI 必须看见）：原样透传给 brain */
      fields: (Array.isArray(s.fields) ? s.fields : []),
      inventory: (Array.isArray(s.inventory) ? s.inventory : []),
      invSlots: (typeof s.invSlots === "number" && s.invSlots > 0) ? s.invSlots : 3,
      build: s.build || {},
      stats: s.stats || null,
      cfg: s.cfg || null,
      balls: (Array.isArray(s.items) ? s.items : []).filter(function (it) { return it && !it.dead; }).map(function (it) {
        var k = String(it.id || it.kind || "?"); var h = 0;
        for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0;
        return { id: h % 8, x: +it.x, y: +it.y, t: 1 };
      }),
      view: s.view || { w: 1280, h: 800, zoom: 1 },
      arena: s.arena || { w: 1200, h: 800 },
      wave: s.wave || 0,
      playing: s.playing !== false
    };
  }

  var plan = null, lastPlanT = 0, enabled = true, frames = 0;
  var lastMeta = null;
  var lastUseAt = 0;
  var lastSampleSync = 0;

  /* ===== 真机校准：积分暴露 S=∫D dt 与每秒得分 K（只统计，不参与决策） ===== */
  var CAL = { runs: (function () { try { return JSON.parse(localStorage.getItem("ZR_CAL") || "[]"); } catch (e) { return []; } })(), cur: null, lastT: 0, lastD: 1, lastDs: 0, lastHp: null, ring: [] };
  function calCloseRun(r, now) {
    try {
      r.dur = now - r.t0;
      r.score = r.scoreMax - r.score0;
      r.dead = !!r.hp0;
      try {
        var dcNow = (window.ZR && window.ZR.deathCount) || 0;
        if (dcNow > (r.dc0 || 0)) r.dead = true;
      } catch (e) {}
      /* 掉血速度：只累计血量的真实下降（回血不抵），按波次分别记 */
      r.hpRate = (r.dur > 0.5) ? +((r.dmg || 0) / r.dur).toFixed(3) : null;
      /* 死前约 2 秒的 D 与主意识 c 序列（10Hz 采样），用来判断死亡是否由 D 尖峰引起 */
      r.d2 = CAL.ring.map(function (q) { return +q.d.toFixed(1); });
      r.c2 = CAL.ring.map(function (q) { return q.c == null ? null : +q.c.toFixed(2); });
      CAL.ring = [];
      CAL.runs.push(r);
      try { localStorage.setItem("ZR_CAL", JSON.stringify(CAL.runs)); } catch (e) {}
    } catch (e) {}
  }
  /* 实测掉血速度（校准）：按波取中位数，供“生存类道具折 T”使用（12/09 少苏定） */
  var HPR = null, HPRn = -1;
  function hpRateTable() {
    var n = CAL.runs.length;
    if (HPR && n === HPRn) return HPR;
    var byW = {};
    for (var i = 0; i < n; i++) {
      var r = CAL.runs[i];
      if (!r || !(r.hpRate > 0) || !r.wave) continue;
      var w = Math.min(30, r.wave | 0);
      (byW[w] || (byW[w] = [])).push(r.hpRate);
    }
    var out = [];
    for (var w2 = 0; w2 <= 30; w2++) {
      var a = byW[w2];
      if (!a || !a.length) continue;
      a.sort(function (x, y) { return x - y; });
      out[w2] = +a[a.length >> 1].toFixed(3);
    }
    HPR = out; HPRn = n;
    return HPR;
  }
  function calTick(s, snap) {
    try {
      var now = performance.now() / 1000;
      var dt = CAL.lastT ? Math.min(0.25, now - CAL.lastT) : 0;
      CAL.lastT = now;
      var playing = !!s.playing;
      /* 死亡判定：只有血被打到 0 的局才算"死"；手动重开/中途退出算删失（只计暴露、不计死亡） */
      if (CAL.cur && s.player && s.player.hp <= 0) CAL.cur.hp0 = true;
      /* 自动重开不会出现 playing=false 的帧，用“得分回落”判定换局 */
      if (playing && CAL.cur && (s.score || 0) + 1e-6 < CAL.cur.scoreMax) {
        calCloseRun(CAL.cur, now);
        CAL.cur = null;
      }
      if (playing && !CAL.cur) {
        CAL.cur = { t0: now, score0: s.score || 0, scoreMax: s.score || 0, wave: s.wave || 0, ex: 0,
                    hpStart: (s.player ? s.player.hp : null), dmg: 0, dw: {}, wt: {},
                    dc0: (window.ZR && window.ZR.deathCount) || 0 };
        CAL.lastHp = (s.player ? s.player.hp : null);
        CAL.ring = [];
      }
      if (playing && CAL.cur) {
        /* 每 0.1 秒独立取样一次危险度：主意识停算时也照常记，避免死亡瞬间记到旧值 */
        if (now - CAL.lastDs >= 0.1) {
          var dv = null;
          try { dv = tributary.selfDanger(snap); } catch (e) { dv = null; }
          if (dv == null && snap.__Dself != null) dv = snap.__Dself;
          if (dv != null && isFinite(dv)) CAL.lastD = dv;
          CAL.lastDs = now;
          CAL.ring.push({ t: now, d: CAL.lastD, c: (plan && plan.c != null) ? plan.c : null });
          while (CAL.ring.length && now - CAL.ring[0].t > 2.2) CAL.ring.shift();
        }
        CAL.cur.ex += CAL.lastD * dt;
        CAL.cur.scoreMax = Math.max(CAL.cur.scoreMax, s.score || 0);
        CAL.cur.wave = Math.max(CAL.cur.wave, s.wave || 0);
        /* 掉血速度：血量真实下降才累计（回血不抵），同时按波次记掉血之和与曝光时长 */
        var wv = s.wave || 0;
        if (s.player && CAL.lastHp != null && s.player.hp < CAL.lastHp) {
          var drop = CAL.lastHp - s.player.hp;
          if (drop > 0 && drop < 1000) {
            CAL.cur.dmg += drop;
            CAL.cur.dw[wv] = (CAL.cur.dw[wv] || 0) + drop;
          }
        }
        if (s.player) CAL.lastHp = s.player.hp;
        CAL.cur.wt[wv] = (CAL.cur.wt[wv] || 0) + dt;
      }
      if (!playing && CAL.cur) { calCloseRun(CAL.cur, now); CAL.cur = null; }
    } catch (e) { /* 统计失败不影响决策 */ }
  }
  function calSummary() {
    var runs = CAL.runs.slice(), cur = CAL.cur;
    var all = runs.slice(); if (cur) all = all.concat([cur]);
    var deaths = 0;
    for (var di = 0; di < runs.length; di++) if (runs[di].dead) deaths++;
    var exp = 0, score = 0, dur = 0;
    for (var i = 0; i < all.length; i++) {
      var r = all[i];
      exp += r.ex || 0;
      if (r.score != null) { score += r.score; dur += r.dur || 0; }
    }
    var waves = runs.map(function (r) { return r.wave; }).sort(function (a, b) { return a - b; });
    function med(a) { if (!a.length) return null; a.sort(function (x, y) { return x - y; }); return a[Math.floor(a.length / 2)]; }
    var dPeaks = [], cPeaks = [];
    for (var j = 0; j < runs.length; j++) {
      var rr = runs[j];
      if (rr.d2 && rr.d2.length) dPeaks.push(Math.max.apply(null, rr.d2));
      if (rr.c2 && rr.c2.length) cPeaks.push(Math.max.apply(null, rr.c2.filter(function (v) { return v != null; })));
    }
    /* 掉血速度：总体 = 总掉血 / 总时长；按波次 = 该波掉血和 / 该波曝光时长和 */
    var dmgSum = 0, dwAll = {}, wtAll = {};
    for (var h = 0; h < runs.length; h++) {
      var rh = runs[h];
      dmgSum += rh.dmg || 0;
      for (var wk in (rh.dw || {})) dwAll[wk] = (dwAll[wk] || 0) + rh.dw[wk];
      for (var wj in (rh.wt || {})) wtAll[wj] = (wtAll[wj] || 0) + rh.wt[wj];
    }
    var hpRateByWave = {};
    for (var wq in dwAll) if (wtAll[wq] > 1) hpRateByWave[wq] = +(dwAll[wq] / wtAll[wq]).toFixed(2);
    return {
      runs: runs.length, deaths: deaths, censored: runs.length - deaths,
      totalExposure: +exp.toFixed(2),
      kappa: exp > 0 ? +(deaths / exp).toFixed(5) : null,
      K_perSec: dur > 0 ? +(score / dur).toFixed(2) : null,
      totalDamage: +dmgSum.toFixed(0),
      hpRate: dur > 0 ? +(dmgSum / dur).toFixed(2) : null,
      hpRateByWave: hpRateByWave,
      meanScore: runs.length ? +(score / runs.length).toFixed(0) : null,
      meanDur: runs.length ? +(dur / runs.length).toFixed(1) : null,
      medianWave: waves.length ? waves[Math.floor(waves.length / 2)] : null,
      deathPeakD: med(dPeaks.filter(function (v) { return isFinite(v); })),
      deathPeakC: med(cPeaks.filter(function (v) { return isFinite(v); })),
      raw: all
    };
  }

  /* 12/11 少苏定：不做“靠近道具减速”，bulletThreat 随之一并删除。 */

  function controller(s) {
    frames++;
    var snap = adapt(s);
    calTick(s, snap);
    var subOut = null;
    try { subOut = sub.step(snap, plan ? plan.profile : null); } catch (e) { console.warn("[AI] 潜意识出错", e); }

    var now = performance.now() / 1000;
    snap.t = now;   // 主意识的时间轴（道具记忆 / 待结算都要用它）；真机快照里没有 t
    /* 12/14 少苏特批：道具样本（localStorage）每 2 秒灌进铁皮价值表；记录器已记 blockedWin */
    if (now - lastSampleSync >= 2) {
      try {
        if (window.ZR && window.ZR.itemSamples && tributary.ingestSamples) tributary.ingestSamples(window.ZR.itemSamples());
      } catch (e) { /* 样本桥接失败不影响决策 */ }
      lastSampleSync = now;
    }
    if (!plan || now - lastPlanT >= 0.2) {   // 决策 5Hz（0.2 秒一次；12/09 少苏要求改回 0.2）
      if (MODE === "tri") {
        try { plan = tributary.plan(snap, { HP_RATES: hpRateTable() }); } catch (e) { console.warn("[AI] 引流主意识出错", e); }
      } else {
        try { plan = main.plan(snap, subOut); } catch (e) { console.warn("[AI] 主意识出错", e); }
      }
      lastPlanT = now;
    }

    /* 主意识说"该用某个道具"就按槽位用掉（同一件 0.35 秒内不重复用） */
    if (MODE === "tri" && plan && plan.useItem && plan.useItem.k && now - lastUseAt > 0.35) {
      try {
        var inv = (window.ZR && ZR.inv) ? (ZR.inv() || []) : [];
        for (var si = 0; si < inv.length; si++) {
          if (inv[si].kind === plan.useItem.kind && inv[si].count > 0) {
            if (window.ZR && ZR.useSlot) ZR.useSlot(si);
            lastUseAt = now;
            break;
          }
        }
      } catch (e) { /* 静默：道具用不掉不该拖垮决策 */ }
    }

    var out;
    if (MODE === "tri") {
      var c = plan && plan.c != null ? plan.c : 0.5;
      var ws = fuseMod.wSub(c), wm = 1 - ws;
      var sx = subOut ? subOut.move.x : 0, sy = subOut ? subOut.move.y : 0;
      var dx = plan && plan.move ? plan.move.x : 0, dy = plan && plan.move ? plan.move.y : 0;
      var mx = sx * ws + dx * wm, my = sy * ws + dy * wm;
      var L = Math.hypot(mx, my) || 1;
      out = { move: { x: mx / L, y: my / L }, aim: (plan && plan.aim) ? (tributary.aimAt ? tributary.aimAt(snap, plan.aim) : plan.aim) : null, attack: true,
              meta: { P: 0, c: c, wm: wm, ws: ws, goal: plan && plan.target ? "去目的地" : "-", veto: false } };
    } else {
      out = fuse(snap, plan, subOut);
    }
    /* 12/11 少苏定：不减速——靠近道具就直线穿过去（到达判定已缩到 10px、末段 carrot 指向道具中心），
       减速会把潜意识的闪避一起压掉，反而吃弹。 */
    /* 自训练：每帧推进换局/采样；训练时把探索角加在最终移动方向上 */
    try { trainer.tick(s, snap, plan, now, (out.meta && out.meta.ws) || 0); } catch (e) { /* 训练失败不影响决策 */ }
    if (trainer.on) out.move = trainer.rotate(out.move);

    lastMeta = out.meta || null;
    paintHud(lastMeta, plan, enabled);
    return enabled ? out : null;
  }

  /* 左下角：把"看得见的决策"打出来，答辩和演示都用得上 */
  var hud = null;
  function paintHud(meta, plan, on) {
    try {
      if (!hud || !hud.parentNode) {
        hud = document.createElement("div");
        hud.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:99999;padding:6px 10px;border-radius:6px;" +
          "background:rgba(0,0,0,.55);color:#9fe;font:12px/1.6 Consolas,monospace;pointer-events:none;white-space:pre";
        document.body.appendChild(hud);
      }
      if (!on) { hud.textContent = "AI 已暂停（F8 继续）"; return; }
      if (!meta || !plan) { hud.textContent = "AI 待机：等开局"; return; }
      hud.textContent =
        "P " + meta.P.toFixed(2) + "  C " + meta.c.toFixed(2) +
        "  w主 " + meta.wm.toFixed(2) + " / w潜 " + meta.ws.toFixed(2) + "\n" +
        "意图 " + meta.goal + (meta.veto ? " · 否决潜意识" : "") +
        "  波 " + (plan ? "" : "") ;
    } catch (e) { /* 静默 */ }
  }

  var attachedOnce = false;
  function attach() {
    if (!window.ZR) { setTimeout(attach, 300); return; }
    window.ZR.attach(controller);
    enabled = true;
    console.log("[AI] 双意识体已接管；F8 开关");
    if (attachedOnce) return;
    attachedOnce = true;
    try {
      document.addEventListener("keydown", function (ev) {
        if (ev && ev.key === "F8") { enabled = !enabled; console.log("[AI] " + (enabled ? "继续" : "暂停")); }
      });
    } catch (e) { /* 静默 */ }
  }
  function detach() {
    enabled = false;
    try { if (window.ZR && window.ZR.detach) window.ZR.detach(); } catch (e) { /* 静默 */ }
    window.__ZR_MOVE__ = null;
    window.__ZR_AIM__ = null;
    console.log("[AI] 已交还控制");
  }
  if (/[?&]ai=1/.test(location.search || "")) attach();

  window.AI = {
    attach: attach,
    detach: detach,
    get on() { return enabled; },
    pause: function () { enabled = false; },
    resume: function () { enabled = true; },
    setMode: function (m) { MODE = (m === "tri" ? "tri" : "old"); plan = null; console.log("[AI] mode =", MODE); return MODE; },
    weights: function () { return { sub: WEIGHTS.sub, main: WEIGHTS.main, meta: WEIGHTS.meta }; },
    get mode() { return MODE; },
    get plan() { return plan; },
    get meta() { return lastMeta; },
    get frames() { return frames; },
    cal: calSummary,
    calClear: function () { CAL.runs = []; CAL.cur = null; try { localStorage.removeItem("ZR_CAL"); } catch (e) {} },
    /* 自训练已停用（12/10 少苏定：本能固定、策略才学——潜意识不参与在线训练） */
    trainStart: function () {
      return { on: false, disabled: true, runs: 0, recent: [], base: 0,
        why: "本能固定，策略才学：潜意识不参与在线训练；学习改到主意识" };
    },
    trainStop: function () { return trainer.stop(); },
    trainState: function () { return trainer.state(); }
  };
  window.__AI_LOADED__ = true;
})();
