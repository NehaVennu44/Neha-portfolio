/** Draws the sparkle: a four-point star, a tapering light trail and falling glitter. */

interface Tone {
  core: string;
  glow: string;
  glowStrength: number;
}

const ON_DARK: Tone = { core: '255, 255, 255', glow: '84, 172, 255', glowStrength: 0.75 };
const ON_LIGHT: Tone = { core: '8, 40, 153', glow: '38, 98, 235', glowStrength: 0.4 };

const STAR_SIZE = 56;
const TRAIL_MS = 480;
const MAX_GLITTER = 110;

/** Higher values give wider, softer turns and a little more delay. */
const FOLLOW_SECONDS = 0.045;
const STEP_SECONDS = 0.004;
const TRAIL_SPACING = 2.5;
const MAX_LEAN = 0.5; // about 28 degrees
const LEAN_PER_SPEED = 0.0007;
const SPRING = 90;
const DAMPING = 9;

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

interface Glitter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  age: number;
}

/** The star is drawn once per tone, then only stamped. */
function createStar(tone: Tone, ratio: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = STAR_SIZE * ratio;
  const context = canvas.getContext('2d')!;
  context.scale(ratio, ratio);
  context.translate(STAR_SIZE / 2, STAR_SIZE / 2);

  const halo = context.createRadialGradient(0, 0, 0, 0, 0, STAR_SIZE * 0.34);
  halo.addColorStop(0, `rgba(${tone.glow}, ${tone.glowStrength})`);
  halo.addColorStop(0.35, `rgba(${tone.glow}, ${tone.glowStrength * 0.3})`);
  halo.addColorStop(1, `rgba(${tone.glow}, 0)`);
  context.fillStyle = halo;
  context.fillRect(-STAR_SIZE / 2, -STAR_SIZE / 2, STAR_SIZE, STAR_SIZE);

  // Flares: the vertical one is a little longer, as in the reference
  [
    { length: STAR_SIZE * 0.5, angle: 0 },
    { length: STAR_SIZE * 0.42, angle: Math.PI / 2 },
  ].forEach(({ length, angle }) => {
    context.save();
    context.rotate(angle);
    const flare = context.createLinearGradient(0, -length, 0, length);
    flare.addColorStop(0, `rgba(${tone.glow}, 0)`);
    flare.addColorStop(0.5, `rgba(${tone.core}, 1)`);
    flare.addColorStop(1, `rgba(${tone.glow}, 0)`);
    context.fillStyle = flare;
    context.beginPath();
    context.moveTo(0, -length);
    context.quadraticCurveTo(0.8, -1.8, 1.8, 0);
    context.quadraticCurveTo(0.8, 1.8, 0, length);
    context.quadraticCurveTo(-0.8, 1.8, -1.8, 0);
    context.quadraticCurveTo(-0.8, -1.8, 0, -length);
    context.fill();
    context.restore();
  });

  context.fillStyle = `rgb(${tone.core})`;
  context.beginPath();
  context.arc(0, 0, 2.6, 0, Math.PI * 2);
  context.fill();
  return canvas;
}

export function createSparkle(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')!;
  const ratio = Math.min(window.devicePixelRatio, 2);
  const darkStar = createStar(ON_DARK, ratio);
  const lightStar = createStar(ON_LIGHT, ratio);
  const trail: TrailPoint[] = [];
  const glitter: Glitter[] = [];
  let isBlank = true;

  /** Eased by the cursor component. */
  const state = { light: 0, scale: 0 };

  /** The star glides after the pointer and leans into its movement. */
  const pointer = { x: 0, y: 0 };
  const lastPointer = { x: 0, y: 0 };
  const guide = { x: 0, y: 0 };
  const star = { x: 0, y: 0, angle: 0, spin: 0 };

  function resize() {
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    isBlank = false;
  }

  function sprinkle(x: number, y: number, count: number, force: number) {
    for (let i = 0; i < count && glitter.length < MAX_GLITTER; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * force;
      glitter.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 0.5 + Math.random() * 1.1,
        life: 450 + Math.random() * 650,
        age: 0,
      });
    }
  }

  function moveTo(x: number, y: number) {
    pointer.x = x;
    pointer.y = y;
  }

  /** Places the star without gliding, for when the mouse enters the page. */
  function jumpTo(x: number, y: number) {
    moveTo(x, y);
    Object.assign(lastPointer, { x, y });
    Object.assign(guide, { x, y });
    Object.assign(star, { x, y, angle: 0, spin: 0 });
    trail.length = 0;
  }

  function move(time: number, delta: number) {
    const seconds = Math.min(delta, 50) / 1000;
    if (!seconds) return;

    // The guide chases the pointer and the star chases the guide. That gives the star
    // momentum, so it rounds a corner. Small steps keep the curve fine at any frame rate.
    const steps = Math.ceil(seconds / STEP_SECONDS);
    const follow = 1 - Math.exp(-seconds / steps / FOLLOW_SECONDS);
    const startX = star.x;
    const startY = star.y;
    for (let i = 1; i <= steps; i++) {
      const progress = i / steps;
      const targetX = lastPointer.x + (pointer.x - lastPointer.x) * progress;
      const targetY = lastPointer.y + (pointer.y - lastPointer.y) * progress;
      guide.x += (targetX - guide.x) * follow;
      guide.y += (targetY - guide.y) * follow;
      star.x += (guide.x - star.x) * follow;
      star.y += (guide.y - star.y) * follow;

      const last = trail[trail.length - 1];
      if (!last || Math.hypot(star.x - last.x, star.y - last.y) > TRAIL_SPACING) {
        trail.push({ x: star.x, y: star.y, time: time - (1 - progress) * seconds * 1000 });
      }
    }
    lastPointer.x = pointer.x;
    lastPointer.y = pointer.y;
    const stepX = star.x - startX;
    const stepY = star.y - startY;

    // A soft spring: lean while moving, then sway back to rest
    const velocity = (stepX + stepY * 0.35) / seconds;
    const lean = Math.max(-MAX_LEAN, Math.min(MAX_LEAN, velocity * LEAN_PER_SPEED));
    star.spin += ((lean - star.angle) * SPRING - star.spin * DAMPING) * seconds;
    star.angle += star.spin * seconds;

    const distance = Math.hypot(stepX, stepY);
    if (distance > 0.3) {
      // Faster movement sheds more glitter
      const count = distance / 9;
      sprinkle(star.x, star.y, Math.floor(count) + (Math.random() < count % 1 ? 1 : 0), 22);
    }
  }

  function drawTrail(time: number, tone: Tone) {
    context.lineCap = 'butt'; // Round ends would overlap and look like dots
    for (let i = 1; i < trail.length; i++) {
      const point = trail[i];
      const before = trail[i - 1];
      const next = trail[i + 1] ?? point;
      const strength = 1 - (time - point.time) / TRAIL_MS;
      if (strength <= 0) continue;

      // Curves run between midpoints, so the tail never shows corners
      const line = (color: string, width: number) => {
        context.strokeStyle = color;
        context.lineWidth = width;
        context.beginPath();
        context.moveTo((before.x + point.x) / 2, (before.y + point.y) / 2);
        context.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
        context.stroke();
      };
      line(`rgba(${tone.glow}, ${strength * 0.4})`, 6 * strength);
      line(`rgba(${tone.core}, ${strength * strength * 0.95})`, 2 * strength);
    }
  }

  function drawGlitter(delta: number, tone: Tone) {
    for (let i = glitter.length - 1; i >= 0; i--) {
      const speck = glitter[i];
      speck.age += delta;
      if (speck.age >= speck.life) {
        glitter.splice(i, 1);
        continue;
      }
      const seconds = delta / 1000;
      speck.x += speck.vx * seconds;
      speck.y += speck.vy * seconds;
      speck.vy += 14 * seconds;

      const fade = 1 - speck.age / speck.life;
      const twinkle = 0.55 + 0.45 * Math.sin(speck.age * 0.02 + speck.life);
      context.fillStyle = `rgba(${tone.glow}, ${fade * twinkle * 0.35})`;
      context.beginPath();
      context.arc(speck.x, speck.y, speck.size * 2.4, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = `rgba(${tone.core}, ${fade * twinkle})`;
      context.beginPath();
      context.arc(speck.x, speck.y, speck.size, 0, Math.PI * 2);
      context.fill();
    }
  }

  function draw(time: number, delta: number) {
    move(time, delta);
    while (trail.length && time - trail[0].time > TRAIL_MS) trail.shift();

    const isEmpty = !trail.length && !glitter.length && state.scale < 0.01;
    if (isEmpty && isBlank) return;

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    isBlank = isEmpty;
    if (isEmpty) return;

    const tone = state.light > 0.5 ? ON_LIGHT : ON_DARK;
    context.globalAlpha = Math.min(1, state.scale);
    drawTrail(time, tone);
    context.globalAlpha = 1;
    drawGlitter(delta, tone);

    if (state.scale < 0.01) return;
    const size = STAR_SIZE * state.scale * (1 + Math.sin(time * 0.005) * 0.05);
    context.translate(star.x, star.y);
    context.rotate(star.angle);
    context.globalAlpha = 1 - state.light;
    context.drawImage(darkStar, -size / 2, -size / 2, size, size);
    context.globalAlpha = state.light;
    context.drawImage(lightStar, -size / 2, -size / 2, size, size);
    context.globalAlpha = 1;
  }

  resize();
  return { state, pointer, resize, moveTo, jumpTo, sprinkle, draw };
}
