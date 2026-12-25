/**
 * The scroll-driven background: the flowing line from the De Vibe mark writes itself down the page behind the content,
 * led by the star, with embers of red light around it.
 *
 * Everything moves because the visitor scrolls. A few seconds after they stop, it settles and drawing stops, so it does
 * not compete with reading or use battery.
 */

const RED = "214 39 39";
const RED_LIT = "236 58 53";
const EMBER = "255 122 97";
const HOT = "255 196 180"; // the centre of anything glowing
const LINE_START = 104; // just under the header logo
const GLOW_SCALE = 0.25;
const TAU = Math.PI * 2;

type Ember = { x: number; y: number; depth: number; size: number; phase: number };
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Moves a value towards a target by the same share per second, whatever the frame rate. */
const ease = (from: number, to: number, rate: number, dt: number) => from + (to - from) * (1 - Math.exp(-rate * dt));

/** One glowing ember, drawn once and then stamped at any size. */
function makeEmberStamp() {
  const stamp = document.createElement("canvas");
  stamp.width = stamp.height = 64;
  const ctx = stamp.getContext("2d");
  if (ctx) {
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgb(255 128 98)");
    glow.addColorStop(0.13, "rgb(255 84 66)");
    glow.addColorStop(0.24, `rgb(${RED_LIT} / 0.55)`);
    glow.addColorStop(0.5, `rgb(${RED} / 0.17)`);
    glow.addColorStop(1, `rgb(${RED} / 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);
  }
  return stamp;
}

export function playSignatureLight(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const emberStamp = makeEmberStamp();
  // The line's glow is drawn small and scaled up, which makes it soft and cheap.
  const glowCanvas = document.createElement("canvas");
  const glowCtx = glowCanvas.getContext("2d");

  let width = 0;
  let height = 0;
  let lineEnd = 0;
  let pageRoom = 1; // how far the page can scroll
  let textLeft = 20; // where the text column starts
  let embers: Ember[] = [];
  let sparks: Spark[] = [];

  let frame = 0;
  let lastTime = 0;
  let lastScroll = window.scrollY;
  let energy = 0.8; // 0 is still, 1 is fast scrolling
  let head = Math.max(LINE_START, window.scrollY);

  /** Where the line is at a given depth of the page. It hugs the side margins and crosses the middle quickly. */
  const lineX = (y: number) => {
    const margin = Math.max(width < 768 ? 9 : 16, Math.min(90, (width - 1216) / 4));
    const reach = width / 2 - margin;
    const wave = Math.tanh(2.6 * Math.sin((TAU * (y - LINE_START)) / (width < 768 ? 1700 : 2100))) / Math.tanh(2.6);
    const hand = Math.sin(y / 170) * Math.min(12, margin * 0.35);
    const x = width / 2 + wave * reach + hand;
    // The last stretch swings back to the centre, to finish above the logo in the footer.
    const home = smooth(clamp((y - (lineEnd - 620)) / 620, 0, 1));
    return x + (width / 2 - x) * home;
  };

  const measure = () => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    const footer = document.querySelector("footer");
    const pageHeight = document.documentElement.scrollHeight;
    lineEnd = footer ? footer.getBoundingClientRect().top + window.scrollY + 34 : pageHeight - 200;
    pageRoom = Math.max(1, pageHeight - window.innerHeight);
    const column = document.querySelector("footer .shell");
    if (column) textLeft = column.getBoundingClientRect().left + parseFloat(getComputedStyle(column).paddingLeft);

    if (nextWidth !== width || nextHeight !== height) {
      width = nextWidth;
      height = nextHeight;
      const density = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      glowCanvas.width = Math.ceil(width * GLOW_SCALE);
      glowCanvas.height = Math.ceil(height * GLOW_SCALE);
      embers = Array.from({ length: Math.round(clamp((width * height) / 11500, 34, 125)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: 0.25 + Math.random() * 0.75,
        size: 1.3 + Math.random() ** 2.4 * 3.7, // mostly small, a few large
        phase: Math.random() * TAU,
      }));
    }
    wake();
  };

  /** How far out a point is: 0 in the middle of the page, where the text is, and 1 at the sides. */
  const outward = (x: number) => clamp(Math.abs(x - width / 2) / (width / 2), 0, 1);
  /** 1 in the margins beside the text column, 0 once inside it. */
  const besideText = (x: number) => smooth(clamp((textLeft + 1 - Math.min(x, width - x)) / 9, 0, 1));
  /** 1 while the page moves, 0 once it is still and someone may be reading. */
  const awake = () => smooth(clamp(energy * 2.5, 0, 1));

  const drawLine = (top: number) => {
    const from = Math.max(LINE_START, top - 40);
    const to = Math.min(head, top + height + 40);
    if (to - from < 2) return;

    // Strongest near the star and at the page sides. Where it passes behind text it softens once scrolling stops.
    const moving = awake();
    const middle = 0.18 + 0.26 * moving;
    const strengthAt = (y: number) => {
      const x = lineX(y);
      return middle + (1 - middle) * Math.max(besideText(x), outward(x) ** 2 * (0.25 + 0.75 * moving));
    };
    const paint = ctx.createLinearGradient(0, from - top, 0, to - top);
    for (let i = 0; i <= 28; i++) {
      const y = from + ((to - from) * i) / 28;
      const recent = clamp(1 - (head - y) / (height * 1.1), 0.5, 1);
      paint.addColorStop(i / 28, `rgb(${RED_LIT} / ${(strengthAt(y) * recent).toFixed(3)})`);
    }

    const points: { x: number; y: number }[] = [];
    for (let y = from; y < to; y += 7) points.push({ x: lineX(y), y: y - top });
    points.push({ x: lineX(to), y: to - top });

    const small = width < 768 ? 0.7 : 1;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (glowCtx) {
      glowCtx.setTransform(GLOW_SCALE, 0, 0, GLOW_SCALE, 0, 0);
      glowCtx.clearRect(0, 0, width + 4, height + 4);
      glowCtx.lineCap = "round";
      glowCtx.lineJoin = "round";
      glowCtx.strokeStyle = `rgb(${RED_LIT} / ${(0.055 + 0.025 * energy).toFixed(3)})`;
      glowCtx.beginPath();
      points.forEach(({ x, y }) => glowCtx.lineTo(x, y));
      for (let layer = 1; layer <= 9; layer++) {
        glowCtx.lineWidth = (4 + 60 * (layer / 9) ** 1.7) * small;
        glowCtx.stroke();
      }
      // Fades the glow along its length in one pass, so faint layers do not add up to a visible pattern.
      glowCtx.globalCompositeOperation = "destination-in";
      glowCtx.fillStyle = paint;
      glowCtx.fillRect(0, 0, width + 4, height + 4);
      glowCtx.globalCompositeOperation = "source-over";
      ctx.drawImage(glowCanvas, 0, 0, glowCanvas.width / GLOW_SCALE, glowCanvas.height / GLOW_SCALE);
    }

    // The line itself is a pen stroke, like the one in the logo: full at the sides, slim across the middle and at the tip.
    const left: { x: number; y: number }[] = [];
    const right: { x: number; y: number }[] = [];
    points.forEach(({ x, y }, i) => {
      const before = points[Math.max(0, i - 1)];
      const after = points[Math.min(points.length - 1, i + 1)];
      const dx = after.x - before.x;
      const dy = after.y - before.y;
      const length = Math.hypot(dx, dy) || 1;
      const tip = smooth(clamp((head - (y + top)) / 90, 0, 1));
      const half = ((2 + 4.4 * outward(x) ** 2) * (0.35 + 0.65 * tip) * small) / 2;
      left.push({ x: x - (dy / length) * half, y: y + (dx / length) * half });
      right.push({ x: x + (dy / length) * half, y: y - (dx / length) * half });
    });
    ctx.beginPath();
    left.forEach(({ x, y }) => ctx.lineTo(x, y));
    right.reverse().forEach(({ x, y }) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = paint;
    ctx.fill();

    // The newest stretch is still hot.
    const hotLength = height * 0.42;
    const hot = ctx.createLinearGradient(0, head - top - hotLength, 0, head - top);
    for (let i = 0; i <= 8; i++) {
      const heat = (i / 8) ** 1.4 * strengthAt(head - hotLength * (1 - i / 8)) * (0.6 + 0.4 * energy);
      hot.addColorStop(i / 8, `rgb(${HOT} / ${heat.toFixed(3)})`);
    }
    ctx.beginPath();
    points.filter(({ y }) => y >= head - top - hotLength).forEach(({ x, y }) => ctx.lineTo(x, y));
    ctx.strokeStyle = hot;
    ctx.lineWidth = 1.8 * small;
    ctx.stroke();
  };

  const drawStar = (top: number) => {
    const x = lineX(head);
    const y = head - top;
    const small = width < 768 ? 0.6 : 1; // on phones the margin is narrow, so the glow sits right beside the text
    const light = (230 + 190 * energy) * small;
    if (y < -light || y > height + light) return;

    // A star or a strong light resting behind a word would hide it, so over text both show fully only while the page moves.
    const home = head > lineEnd - 40 ? 1 : 0;
    const shown = Math.max(besideText(x), home, awake());
    const halo = ctx.createRadialGradient(x, y, 0, x, y, light);
    halo.addColorStop(0, `rgb(${RED} / ${((0.2 + 0.22 * shown) * small + 0.26 * energy).toFixed(3)})`);
    halo.addColorStop(0.35, `rgb(${RED} / ${0.13 + 0.12 * energy})`);
    halo.addColorStop(1, `rgb(${RED} / 0)`);
    ctx.fillStyle = halo;
    ctx.fillRect(x - light, y - light, light * 2, light * 2);

    const size = (12 + 6 * energy) * (width < 768 ? 0.72 : 1);
    const waist = size * 0.16;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(head / 260) * 0.3); // sways, so it always reads as the star in the logo
    ctx.beginPath();
    ctx.moveTo(0, -size);
    for (let i = 1; i <= 4; i++) {
      const mid = -Math.PI / 2 + (i - 0.5) * (Math.PI / 2);
      const tip = -Math.PI / 2 + i * (Math.PI / 2);
      ctx.quadraticCurveTo(Math.cos(mid) * waist, Math.sin(mid) * waist, Math.cos(tip) * size, Math.sin(tip) * size);
    }
    ctx.globalAlpha = Math.max(0.1, shown);
    ctx.fillStyle = "#fff1ef";
    ctx.fill();
    ctx.restore();
  };

  const drawEmbers = (time: number, scrolled: number, dt: number) => {
    ctx.lineCap = "round";
    const moving = awake();
    for (const ember of embers) {
      // Near embers move more than far ones, which gives the black some depth.
      const travel = -scrolled * ember.depth * 0.5 - (8 + 34 * energy) * ember.depth * energy * dt;
      ember.y += travel;
      ember.x += Math.sin(time / 900 + ember.phase) * 14 * energy * dt;
      if (ember.y < -40 || ember.y > height + 40) {
        ember.y = ember.y < 0 ? height + 38 : -38;
        ember.x = Math.random() * width;
      }
      const twinkle = 0.7 + 0.3 * Math.sin(ember.phase + ember.y / 60);
      // While someone is reading, embers dim, and most of all in the middle where the text is.
      const calm = 0.24 + 0.5 * besideText(ember.x);
      const light = (0.45 + 0.55 * ember.depth) * twinkle * (calm + (1 - calm) * moving);
      const size = ember.size * (0.6 + 0.6 * ember.depth);

      const streak = clamp(-travel * 2.4, -52, 52);
      if (Math.abs(streak) > 3) {
        ctx.globalAlpha = light * 0.5;
        ctx.strokeStyle = `rgb(${EMBER})`;
        ctx.lineWidth = size;
        ctx.beginPath();
        ctx.moveTo(ember.x, ember.y);
        ctx.lineTo(ember.x, ember.y + streak);
        ctx.stroke();
      }
      const spread = size * 5.5;
      ctx.globalAlpha = light;
      ctx.drawImage(emberStamp, ember.x - spread, ember.y - spread, spread * 2, spread * 2);
    }
    ctx.globalAlpha = 1;
  };

  const drawSparks = (top: number, scrolled: number, dt: number) => {
    const fresh = scrolled > 0 && head < lineEnd - 1 ? Math.min(4, Math.floor(scrolled / 10 + Math.random())) : 0;
    for (let i = 0; i < fresh && sparks.length < 90; i++) {
      const angle = Math.random() * TAU;
      const speed = 30 + Math.random() * 130;
      sparks.push({
        x: lineX(head),
        y: head,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 30,
        age: 0,
        life: 0.5 + Math.random() * 0.9,
      });
    }
    sparks = sparks.filter((spark) => (spark.age += dt) < spark.life);
    for (const spark of sparks) {
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      const left = 1 - spark.age / spark.life;
      const spread = 5 + left * 11;
      ctx.globalAlpha = left;
      ctx.drawImage(emberStamp, spark.x - spread, spark.y - top - spread, spread * 2, spread * 2);
    }
    ctx.globalAlpha = 1;
  };

  const step = (time: number) => {
    const dt = clamp((time - lastTime) / 1000, 0.001, 0.05);
    lastTime = time;
    const top = window.scrollY;
    // A new page starts at its own top, which is not scrolling.
    const jumped = Math.abs(top - lastScroll) > height * 1.5;
    const scrolled = jumped ? 0 : top - lastScroll;
    lastScroll = top;

    const push = clamp(Math.abs(scrolled) / dt / 1300, 0, 1);
    energy = ease(energy, push, push > energy ? 9 : 1.1, dt);

    const goal = clamp(top + height * (0.52 + 0.4 * clamp(top / pageRoom, 0, 1)), LINE_START, lineEnd);
    if (Math.abs(goal - head) > height * 1.5) head = Math.max(LINE_START, goal - height * 0.6);
    head = ease(head, goal, 4.5, dt);

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    drawEmbers(time, scrolled, dt);
    drawLine(top);
    drawSparks(top, scrolled, dt);
    drawStar(top);

    const settled = energy < 0.012 && Math.abs(goal - head) < 0.4 && sparks.length === 0;
    frame = settled ? 0 : requestAnimationFrame(step);
  };

  const wake = () => {
    if (frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(step);
  };

  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  observer.observe(canvas);
  window.addEventListener("scroll", wake, { passive: true });

  return () => {
    cancelAnimationFrame(frame);
    frame = -1; // keeps a late scroll or resize from starting it again
    observer.disconnect();
    window.removeEventListener("scroll", wake);
    ctx.clearRect(0, 0, width, height);
  };
}
