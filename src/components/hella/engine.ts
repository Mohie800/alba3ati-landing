// A small canvas slice of الحلة for the hero. Units are map tiles; art comes from the game's pack.

const CHUNK = 8; // tiles per map image
const ART = 128; // sprite px per tile
const CELL_W = 126; // sheet cell (sprites are stored at 75%)
const CELL_H = 168;
const SHEET_K = 0.75;
const FEET = 106 / 112;
const SPEED = 5;
const LIGHT = 4;
const STRIDE = 0.36; // tiles per walk frame
const NIGHT = "rgb(59,79,145)";
const WARM = "255,240,216";

type P = { x: number; y: number };
type Dir = "down" | "up" | "side";
type Char = "v" | "w";

type Walker = P & {
  name: string;
  char: Char;
  color: string;
  path: P[];
  dir: Dir;
  flip: boolean;
  dist: number;
  moving: boolean;
  wait: number;
  frozen: boolean;
  sheet?: HTMLCanvasElement;
};

type Nav = {
  w: number;
  h: number;
  k: number; // cells per tile
  rows: string[];
  lamps: [number, number, number][];
  zones: [string, number, number, number][];
};

export type Phase = "idle" | "role" | "chore" | "working" | "search" | "trail" | "meeting" | "vote" | "won" | "lost";

export type DemoState = {
  phase: Phase;
  done: number;
  place: string;
  suspect: string | null; // who stands at the end of the trail, once seen
  killer: string;
};

export type Suspect = { name: string; portrait: string };

const DRUM: P = { x: 45.5, y: 36.5 };
const DUNKI: P = { x: 75.5, y: 38.6 };
const SOUQ: P = { x: 62.5, y: 10.5 };
const START: P = { x: 54, y: 36.5 };
const SPOTS: P[] = [
  { x: 45.5, y: 42 }, { x: 51, y: 36.5 }, { x: 61.5, y: 35.5 }, { x: 66, y: 40 }, DUNKI,
  { x: 45.5, y: 28 }, { x: 49.5, y: 21.5 }, { x: 62.5, y: 12.5 }, SOUQ, { x: 72, y: 11 },
  { x: 58.5, y: 47.5 }, { x: 28.5, y: 36 }, { x: 33.5, y: 21.5 }, { x: 82, y: 28 }, { x: 45.5, y: 47.5 },
];
export const VICTIM = "سارة";
const BOTS: [string, Char, string][] = [
  ["عثمان", "v", "#27ae60"],
  ["هبة", "w", "#8e44ad"],
  ["الطيب", "v", "#2e86c1"],
  ["رؤى", "w", "#f39c12"],
];
const FRAMES = ["stand", "step1", "step2"];
const DIRS: Dir[] = ["down", "side", "up"];

const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function load(src: string) {
  return new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });
}

export async function createVillage(
  canvas: HTMLCanvasElement,
  { still, font, onState }: { still: boolean; font: string; onState: (s: DemoState) => void },
) {
  const ctx = canvas.getContext("2d")!;
  const night = document.createElement("canvas");
  const nctx = night.getContext("2d")!;
  const [nav, walkers, lampImg, drumImg, bodyImg, printL, printR] = await Promise.all([
    fetch("/hella/nav.json").then((r) => r.json() as Promise<Nav>),
    load("/hella/walkers.webp"),
    load("/hella/lamp.webp"),
    load("/hella/drum.webp"),
    load("/hella/body.webp"),
    load("/hella/print-left.webp"),
    load("/hella/print-right.webp"),
  ]);
  const GW = nav.w * nav.k;
  const GH = nav.h * nav.k;
  const lamps = nav.lamps.map(([x, y, r]) => ({ x, y, r }));

  // ---- walkers ----

  function paint(char: Char, color: string) {
    const c = document.createElement("canvas");
    c.width = CELL_W * 9;
    c.height = CELL_H;
    const g = c.getContext("2d")!;
    const sy = char === "v" ? 0 : CELL_H * 2;
    g.drawImage(walkers, 0, sy + CELL_H, c.width, CELL_H, 0, 0, c.width, CELL_H);
    g.globalCompositeOperation = "multiply";
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, CELL_H);
    g.globalCompositeOperation = "destination-in";
    g.drawImage(walkers, 0, sy + CELL_H, c.width, CELL_H, 0, 0, c.width, CELL_H);
    g.globalCompositeOperation = "destination-over";
    g.drawImage(walkers, 0, sy, c.width, CELL_H, 0, 0, c.width, CELL_H);
    return c;
  }

  const make = (name: string, char: Char, color: string, at: P): Walker => ({
    ...at, name, char, color, path: [], dir: "down", flip: false, dist: 0, moving: false, wait: 0, frozen: false,
    sheet: paint(char, color),
  });
  const me = make("إنت", "v", "#e8d5b0", START);
  const bots = BOTS.map(([n, c, col], i) => make(n, c, col, SPOTS[i]));
  // Beside the headline two of them always walk with you.
  const COMPANY: P[] = [{ x: -1.5, y: 0.7 }, { x: 1.4, y: 1.1 }];
  COMPANY.forEach((o, i) => Object.assign(bots[i], { x: START.x + o.x, y: START.y + o.y }));
  const suspects: Suspect[] = bots.map((b) => {
    const c = document.createElement("canvas");
    c.width = CELL_W;
    c.height = CELL_H;
    c.getContext("2d")!.drawImage(b.sheet!, 0, 0, CELL_W, CELL_H, 0, 0, CELL_W, CELL_H);
    return { name: b.name, portrait: c.toDataURL() };
  });

  // ---- walking ----

  const open = (cx: number, cy: number) => cx >= 0 && cy >= 0 && cx < GW && cy < GH && nav.rows[cy][cx] === ".";
  const canStand = (x: number, y: number) => open(Math.floor(x * nav.k), Math.floor(y * nav.k));
  const centre = (c: number) => (c + 0.5) / nav.k;

  function clear(a: P, b: P) {
    const n = Math.ceil(dist(a, b) * 6);
    for (let i = 1; i <= n; i++) if (!canStand(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n)) return false;
    return true;
  }

  /** Shortest walk; to the nearest reachable spot when the target itself is blocked. */
  function route(from: P, to: P): P[] {
    const prev = new Int32Array(GW * GH).fill(-1);
    const s = Math.floor(from.y * nav.k) * GW + Math.floor(from.x * nav.k);
    const tx = Math.floor(to.x * nav.k);
    const ty = Math.floor(to.y * nav.k);
    const q = [s];
    prev[s] = s;
    let best = s;
    let bestD = Infinity;
    for (let i = 0; i < q.length; i++) {
      const c = q[i];
      const x = c % GW;
      const y = (c - x) / GW;
      const d = Math.hypot(x - tx, y - ty);
      if (d < bestD) {
        bestD = d;
        best = c;
        if (!d) break;
      }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        if (!open(x + dx, y + dy) || (dx && dy && !(open(x + dx, y) && open(x, y + dy)))) continue;
        const n = (y + dy) * GW + x + dx;
        if (prev[n] !== -1) continue;
        prev[n] = c;
        q.push(n);
      }
    }
    const cells: P[] = [];
    for (let c = best; c !== s; c = prev[c]) cells.push({ x: centre(c % GW), y: centre(Math.floor(c / GW)) });
    cells.reverse();
    const out: P[] = [];
    let at: P = from;
    for (let i = 0; i < cells.length; ) {
      let j = i;
      while (j + 1 < cells.length && clear(at, cells[j + 1])) j++;
      out.push(cells[j]);
      at = cells[j];
      i = j + 1;
    }
    return out;
  }

  /** The point `d` tiles along a path, and the path up to it. */
  function along(from: P, path: P[], d: number) {
    const pts: P[] = [from];
    let at = from;
    for (const p of path) {
      const l = dist(at, p);
      if (l >= d) {
        pts.push({ x: at.x + ((p.x - at.x) * d) / l, y: at.y + ((p.y - at.y) * d) / l });
        return pts;
      }
      d -= l;
      pts.push(p);
      at = p;
    }
    return pts;
  }
  const lengthOf = (from: P, path: P[]) => path.reduce((s, p, i) => s + dist(i ? path[i - 1] : from, p), 0);

  function move(w: Walker, dx: number, dy: number) {
    const x0 = w.x;
    const y0 = w.y;
    if (canStand(w.x + dx, w.y)) w.x += dx;
    if (canStand(w.x, w.y + dy)) w.y += dy;
    face(w, w.x - x0, w.y - y0);
  }
  function face(w: Walker, dx: number, dy: number) {
    const d = Math.hypot(dx, dy);
    w.moving = d > 0.0005;
    w.dist += d;
    if (!w.moving) return;
    if (Math.abs(dx) > Math.abs(dy) * 1.1) {
      w.dir = "side";
      w.flip = dx > 0; // side frames face left
    } else if (Math.abs(dy) > Math.abs(dx) * 1.1) {
      w.dir = dy < 0 ? "up" : "down";
      w.flip = false;
    }
  }
  function follow(w: Walker, step: number) {
    const x0 = w.x;
    const y0 = w.y;
    while (step > 0 && w.path.length) {
      const p = w.path[0];
      const l = dist(w, p);
      if (l <= step) {
        w.x = p.x;
        w.y = p.y;
        step -= l;
        w.path.shift();
      } else {
        w.x += ((p.x - w.x) / l) * step;
        w.y += ((p.y - w.y) / l) * step;
        step = 0;
      }
    }
    face(w, w.x - x0, w.y - y0);
  }

  // ---- the story ----

  const state: DemoState = { phase: "idle", done: 0, place: "", suspect: null, killer: "" };
  const emit = () => onState({ ...state });
  let goal: P | null = null;
  let hint: P[] = [];
  let hintAt = 0;
  let until = 0;
  let body: P | null = null;
  let prints: (P & { a: number; left: boolean })[] = [];
  let killer: Walker | null = null;
  let tap: (P & { t: number }) | null = null;
  let now = 0;
  const keys = new Set<string>();

  const seenAt = (p: P) => {
    let k = 0;
    for (const l of [{ x: me.x, y: me.y, r: LIGHT }, ...lamps]) {
      const d = Math.hypot(p.x - l.x, p.y - l.y) / l.r;
      k = Math.max(k, clamp((1 - d) * 3, 0, 1));
    }
    return k;
  };
  const zoneOf = (p: P) => {
    let name = "بيوت الجالوص";
    let best = 1;
    for (const [n, x, y, r] of nav.zones) {
      const d = Math.hypot(p.x - x, p.y - y) / r;
      if (d < best) {
        best = d;
        name = n;
      }
    }
    return name;
  };

  function plantBody(to: P) {
    const path = route(me, to);
    const pts = along(me, path, Math.max(9, lengthOf(me, path) * 0.45));
    body = pts[pts.length - 1];
    const far = SPOTS.map((s) => ({ s, p: route(body!, s) }))
      .filter((o) => lengthOf(body!, o.p) > 10)
      .sort((a, b) => dist(b.p[0], me) - dist(a.p[0], me))[0];
    const trail = along(body, far.p, 8.5);
    const hidden = bots.filter((b) => !onScreen(b));
    killer = (hidden.length ? hidden : bots)[Math.floor(Math.random() * (hidden.length || bots.length))];
    const end = trail[trail.length - 1];
    Object.assign(killer, { x: end.x, y: end.y, path: [], frozen: true, dir: "down", moving: false });
    prints = [];
    let carry = 0.8;
    let left = true;
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1];
      const b = trail[i];
      const l = dist(a, b);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      for (; carry < l; carry += 0.5) {
        const side = left ? -0.13 : 0.13;
        prints.push({
          x: a.x + Math.cos(ang) * carry - Math.sin(ang) * side,
          y: a.y + Math.sin(ang) * carry + Math.cos(ang) * side,
          a: ang + Math.PI / 2,
          left,
        });
        left = !left;
      }
      carry -= l;
    }
    prints = prints.slice(0, -1);
    state.killer = killer.name;
  }

  function play() {
    Object.assign(state, { phase: "role", done: 0, place: "", suspect: null, killer: "" });
    body = null;
    prints = [];
    killer = null;
    goal = null;
    me.path = [];
    if (dist(me, START) > 6 && still) Object.assign(me, START);
    bots.forEach((b) => (b.frozen = false));
    until = now + 2.2;
    canvasFocus = 1;
    emit();
  }
  function stop() {
    state.phase = "idle";
    body = null;
    prints = [];
    goal = null;
    canvasFocus = 0;
    bots.forEach((b) => (b.frozen = false));
    keys.clear();
    emit();
  }
  function report() {
    if (!body) return;
    state.phase = "meeting";
    state.place = zoneOf(body);
    until = now + 2.4;
    goal = null;
    me.path = [];
    keys.clear();
    emit();
  }
  function vote(name: string) {
    state.phase = name === state.killer ? "won" : "lost";
    emit();
  }

  const canWalk = () => ["chore", "search", "trail"].includes(state.phase);

  function story() {
    if (state.phase === "role" && now > until) {
      state.phase = "chore";
      goal = dist(me, DUNKI) < 6 ? SOUQ : DUNKI;
      state.place = goal === DUNKI ? "الدونكي" : "السوق";
      emit();
    } else if (state.phase === "chore" && goal && dist(me, goal) < 1.7) {
      state.phase = "working";
      me.path = [];
      until = now + 1.8;
      emit();
    } else if (state.phase === "working" && now > until) {
      state.done = 1;
      state.phase = "search";
      goal = goal === DUNKI ? SOUQ : DUNKI;
      state.place = goal === DUNKI ? "الدونكي" : "السوق";
      plantBody(goal);
      emit();
    } else if (state.phase === "search" && body) {
      if (dist(me, body) < 3.4) {
        state.phase = "trail";
        state.place = zoneOf(body);
        goal = null;
        emit();
      } else if (goal && dist(me, goal) < 1.7) {
        // Came by another street: the next errand passes the body.
        goal = goal === DUNKI ? SOUQ : DUNKI;
        state.done = 2;
        state.place = goal === DUNKI ? "الدونكي" : "السوق";
        killer!.frozen = false;
        plantBody(goal);
        emit();
      }
    } else if (state.phase === "trail" && !state.suspect && killer && dist(me, killer) < 3.4) {
      state.suspect = killer.name;
      emit();
    } else if (state.phase === "meeting" && now > until) {
      state.phase = "vote";
      emit();
    }
  }

  function update(dt: number) {
    story();
    const kx = (keys.has("ArrowRight") || keys.has("KeyD") ? 1 : 0) - (keys.has("ArrowLeft") || keys.has("KeyA") ? 1 : 0);
    const ky = (keys.has("ArrowDown") || keys.has("KeyS") ? 1 : 0) - (keys.has("ArrowUp") || keys.has("KeyW") ? 1 : 0);
    if (canWalk() && (kx || ky)) {
      me.path = [];
      const l = Math.hypot(kx, ky);
      move(me, (kx / l) * SPEED * dt, (ky / l) * SPEED * dt);
    } else if (canWalk()) follow(me, SPEED * dt);
    else if (state.phase === "idle" && !still) {
      if (!me.path.length && (me.wait -= dt) <= 0) {
        me.wait = 1.4;
        const near = SPOTS.filter((s) => dist(s, me) > 5 && dist(s, me) < 20);
        me.path = route(me, near[Math.floor(Math.random() * near.length)] ?? START);
      }
      follow(me, 2.6 * dt);
    } else follow(me, 0);

    for (const b of bots) {
      if (b.frozen || (still && state.phase === "idle")) {
        b.moving = false;
        continue;
      }
      const beside = state.phase === "idle" ? COMPANY[bots.indexOf(b)] : undefined;
      if (beside) {
        const p = { x: me.x + beside.x, y: me.y + beside.y };
        const d = dist(p, b);
        if (d > 12) Object.assign(b, { x: me.x, y: me.y, path: [] });
        else if (d > 0.9 && now > b.wait) {
          b.wait = now + 0.5;
          b.path = route(b, p);
        }
        follow(b, (d > 2.5 ? 3.6 : 2.5) * dt);
        continue;
      }
      if (b.wait > 10) b.wait = 0;
      if (!b.path.length) {
        b.moving = false;
        if ((b.wait -= dt) > 0) continue;
        b.wait = 1 + Math.random() * 2.5;
        const near = SPOTS.filter((s) => dist(s, me) < 14 && dist(s, b) > 3);
        const s = near[Math.floor(Math.random() * near.length)] ?? DRUM;
        b.path = route(b, { x: s.x + Math.random() * 3 - 1.5, y: s.y + Math.random() * 3 - 1.5 });
      }
      follow(b, 3 * dt);
    }

    if (goal && now > hintAt) {
      hintAt = now + 0.4;
      hint = route(me, goal);
    }
  }

  // ---- drawing ----

  let W = 0;
  let H = 0;
  let dpr = 1;
  let zoom = 64;
  let canvasFocus = 0; // 0 = beside the headline, 1 = centred for play
  let focus = 0;
  const cam: P = { x: START.x, y: START.y };
  const chunks = new Map<string, HTMLImageElement>();

  function resize() {
    const r = canvas.getBoundingClientRect();
    W = r.width;
    H = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    night.width = Math.ceil(W / 4);
    night.height = Math.ceil(H / 4);
    zoom = clamp(W / 9.5, 44, 72);
  }
  const anchor = () => {
    const wide = W > 960;
    const ax = wide ? 0.27 + (0.5 - 0.27) * focus : 0.5;
    const ay = wide ? 0.56 : 0.3 + (0.52 - 0.3) * focus;
    return { x: W * ax, y: H * ay };
  };
  const sx = (x: number) => (x - cam.x) * zoom + anchor().x;
  const sy = (y: number) => (y - cam.y) * zoom + anchor().y;
  function onScreen(p: P) {
    const x = sx(p.x);
    const y = sy(p.y);
    return x > -40 && y > -40 && x < W + 40 && y < H + 90;
  }

  function chunk(cx: number, cy: number) {
    const key = `${cx}-${cy}`;
    let img = chunks.get(key);
    if (!img) {
      img = new Image();
      img.src = `/hella/map/${key}.webp`;
      chunks.set(key, img);
    }
    return img.complete && img.naturalWidth ? img : null;
  }

  function label(text: string, x: number, y: number, color: string) {
    ctx.font = `700 ${Math.round(zoom * 0.25)}px ${font}`;
    ctx.textAlign = "center";
    ctx.lineJoin = "round";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(10,12,30,.85)";
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function drawWalker(w: Walker, alpha: number) {
    const frame = w.moving ? [1, 0, 2, 0][Math.floor(w.dist / STRIDE) % 4] : 0;
    const col = DIRS.indexOf(w.dir) * FRAMES.length + frame;
    const k = zoom / (ART * SHEET_K);
    const dw = CELL_W * k;
    const dh = CELL_H * k;
    ctx.globalAlpha = alpha;
    ctx.save();
    ctx.translate(sx(w.x), sy(w.y));
    ctx.fillStyle = "rgba(0,0,0,.3)";
    ctx.beginPath();
    ctx.ellipse(0, 0, zoom * 0.27, zoom * 0.1, 0, 0, 7);
    ctx.fill();
    if (w.flip) ctx.scale(-1, 1);
    ctx.drawImage(w.sheet!, col * CELL_W, 0, CELL_W, CELL_H, -dw / 2, -dh * FEET, dw, dh);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  const sprite = (img: HTMLImageElement, p: P, tiles: number, ox: number, oy: number) => {
    const w = tiles * zoom;
    const h = (w * img.naturalHeight) / img.naturalWidth;
    ctx.drawImage(img, sx(p.x) - w * ox, sy(p.y) - h * oy, w, h);
  };

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#6b5a49";
    ctx.fillRect(0, 0, W, H);
    const a = anchor();
    const x0 = cam.x - a.x / zoom;
    const y0 = cam.y - a.y / zoom;
    for (let cy = Math.max(0, Math.floor(y0 / CHUNK)); cy < Math.min(nav.h / CHUNK, (y0 + H / zoom) / CHUNK); cy++)
      for (let cx = Math.max(0, Math.floor(x0 / CHUNK)); cx < Math.min(nav.w / CHUNK, (x0 + W / zoom) / CHUNK); cx++) {
        const img = chunk(cx, cy);
        if (img) ctx.drawImage(img, sx(cx * CHUNK), sy(cy * CHUNK), CHUNK * zoom + 0.6, CHUNK * zoom + 0.6);
      }

    for (const p of prints) {
      const k = seenAt(p);
      if (!k) continue;
      const img = p.left ? printL : printR;
      ctx.save();
      ctx.globalAlpha = k;
      ctx.translate(sx(p.x), sy(p.y));
      ctx.rotate(p.a);
      const w = zoom * 0.17;
      const h = (w * img.naturalHeight) / img.naturalWidth;
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }

    const items: { y: number; d: () => void }[] = [];
    for (const l of lamps) if (onScreen(l)) items.push({ y: l.y + 0.25, d: () => sprite(lampImg, { x: l.x, y: l.y + 0.25 }, 1.5, 0.5, 1) });
    items.push({ y: DRUM.y + 0.19, d: () => sprite(drumImg, { x: DRUM.x, y: DRUM.y + 0.19 }, 1.2, 0.5, 1) });
    if (body) items.push({ y: body.y - 0.1, d: () => sprite(bodyImg, body!, 1.95, 0.5, 0.6) });
    const seen = new Map<Walker, number>([[me, 1]]);
    for (const b of bots) if (onScreen(b)) seen.set(b, seenAt(b));
    for (const [w, k] of seen) if (k > 0) items.push({ y: w.y, d: () => drawWalker(w, k) });
    items.sort((p, q) => p.y - q.y).forEach((i) => i.d());

    // Night: moonlight multiplied over the village, with warm holes at the lamps and at me.
    const q = 0.25;
    nctx.globalCompositeOperation = "source-over";
    nctx.fillStyle = NIGHT;
    nctx.fillRect(0, 0, night.width, night.height);
    nctx.globalCompositeOperation = "screen";
    const glow = (x: number, y: number, r: number) => {
      const gx = sx(x) * q;
      const gy = sy(y) * q;
      const gr = r * zoom * q;
      if (gx < -gr || gy < -gr || gx > night.width + gr || gy > night.height + gr) return;
      const g = nctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
      g.addColorStop(0, `rgba(${WARM},1)`);
      g.addColorStop(0.55, `rgba(${WARM},.95)`);
      g.addColorStop(1, `rgba(${WARM},0)`);
      nctx.fillStyle = g;
      nctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
    };
    for (const l of lamps) glow(l.x, l.y, l.r * (still ? 1 : 0.98 + 0.02 * Math.sin(now * 5 + l.x)));
    glow(me.x, me.y, LIGHT);
    ctx.globalCompositeOperation = "multiply";
    ctx.drawImage(night, 0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    for (const [w, k] of seen)
      if (k > 0.35) {
        ctx.globalAlpha = k;
        label(w.name, sx(w.x), sy(w.y) - zoom * 1.55, "#fff");
      }
    ctx.globalAlpha = 1;
    if (body && seenAt(body) > 0.35) label(VICTIM, sx(body.x), sy(body.y) - zoom * 0.75, "#ffb08a");

    if (goal && canWalk() && hint.length) {
      const pts = along(me, hint, 3);
      const p = pts[pts.length - 1];
      const ang = Math.atan2(p.y - me.y, p.x - me.x);
      const r = zoom * (1.9 + (still ? 0 : 0.1 * Math.sin(now * 6)));
      ctx.save();
      ctx.translate(sx(me.x) + Math.cos(ang) * r, sy(me.y) - zoom * 0.6 + Math.sin(ang) * r);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(zoom * 0.3, 0);
      ctx.lineTo(-zoom * 0.2, -zoom * 0.22);
      ctx.lineTo(-zoom * 0.08, 0);
      ctx.lineTo(-zoom * 0.2, zoom * 0.22);
      ctx.closePath();
      ctx.lineWidth = 5;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#1a1530";
      ctx.stroke();
      ctx.fillStyle = "#ffd34d";
      ctx.fill();
      ctx.restore();
    }
    if (tap && now - tap.t < 0.45) {
      const k = (now - tap.t) / 0.45;
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = "#ffd34d";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(sx(tap.x), sy(tap.y), zoom * (0.15 + 0.3 * k), zoom * (0.09 + 0.18 * k), 0, 0, 7);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    if (state.phase === "working") {
      const k = 1 - (until - now) / 1.8;
      ctx.lineWidth = 6;
      ctx.strokeStyle = "rgba(10,12,30,.7)";
      ctx.beginPath();
      ctx.arc(sx(me.x), sy(me.y) - zoom * 0.7, zoom * 1.05, 0, 7);
      ctx.stroke();
      ctx.strokeStyle = "#ffd34d";
      ctx.beginPath();
      ctx.arc(sx(me.x), sy(me.y) - zoom * 0.7, zoom * 1.05, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(k, 0, 1));
      ctx.stroke();
    }
  }

  let raf = 0;
  let last = 0;
  let running = false;
  function frame(t: number) {
    if (!running) return;
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 0);
    last = t;
    now += dt;
    update(dt);
    focus += (canvasFocus - focus) * (still ? 1 : Math.min(1, dt * 4));
    const f = still && state.phase === "idle" ? 1 : Math.min(1, dt * 7);
    cam.x += (me.x - cam.x) * f;
    cam.y += (me.y - 0.6 - cam.y) * f;
    draw();
    raf = requestAnimationFrame(frame);
  }
  const run = (on: boolean) => {
    if (on === running) return;
    running = on;
    last = 0;
    if (on) raf = requestAnimationFrame(frame);
    else cancelAnimationFrame(raf);
  };

  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  return {
    suspects,
    play,
    stop,
    report,
    vote,
    run,
    walkTo(clientX: number, clientY: number, mark = true) {
      if (!canWalk()) return;
      const r = canvas.getBoundingClientRect();
      const a = anchor();
      const p = { x: cam.x + (clientX - r.left - a.x) / zoom, y: cam.y + (clientY - r.top - a.y) / zoom };
      me.path = route(me, p);
      if (mark) tap = { ...p, t: now };
    },
    key(code: string, down: boolean) {
      if (down) keys.add(code);
      else keys.delete(code);
    },
    destroy() {
      run(false);
      ro.disconnect();
    },
  };
}

export type Village = Awaited<ReturnType<typeof createVillage>>;
