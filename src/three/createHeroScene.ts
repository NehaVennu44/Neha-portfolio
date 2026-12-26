import {
  BufferAttribute,
  BufferGeometry,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  Timer,
  WebGLRenderer,
} from 'three';

/** The orbit drawn in the portrait, measured on the 622 x 577 image. */
const ORBIT = {
  image: { width: 622, height: 577 },
  frame: { width: 634, offsetX: 6, offsetY: -4 },
  center: { x: 303, y: 323.6 },
  radius: { major: 248.2, minor: 72 },
  rotation: (-21.4 * Math.PI) / 180,
};

const STAR_COUNT = 150;
const TRAIL_LENGTH = 70;
const LAP_SECONDS = 9;

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aDepth;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    // Nearer points (larger aDepth) shift more with the pointer
    p.xy += uPointer * aDepth;
    float twinkle = aDepth > 0.0 ? 0.65 + 0.35 * sin(uTime * (0.4 + aDepth * 0.05) + position.x) : 1.0;
    vAlpha = aAlpha * twinkle;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * uPixelRatio;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(0.95), disc * vAlpha);
  }
`;

function createPoints(count: number) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute('aSize', new BufferAttribute(new Float32Array(count), 1));
  geometry.setAttribute('aAlpha', new BufferAttribute(new Float32Array(count), 1));
  geometry.setAttribute('aDepth', new BufferAttribute(new Float32Array(count), 1));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uPointer: { value: [0, 0] },
    },
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

function createLayer(host: HTMLElement) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  host.append(renderer.domElement);

  const comet = createPoints(TRAIL_LENGTH);
  const scene = new Scene();
  scene.add(comet);
  return { renderer, scene, comet };
}

/**
 * Draws faint drifting stars, and a comet that runs along the orbit in the portrait.
 * There is one canvas behind the portrait and one in front of it. The comet crosses in
 * front of Neha on the near half of each lap and goes behind her on the far half.
 * World units are CSS pixels with the origin at the top left of the hero.
 */
export function createHeroScene(backHost: HTMLElement, frontHost: HTMLElement, portrait: HTMLElement) {
  const back = createLayer(backHost);
  const front = createLayer(frontHost);
  const layers = [back, front];

  const camera = new OrthographicCamera(0, 1, 0, -1, -10, 10);
  const stars = createPoints(STAR_COUNT);
  back.scene.add(stars);

  // Random positions are kept as fractions, so a resize never reshuffles the sky
  const seeds = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random(),
    y: Math.random(),
    depth: 1 + Math.random() * 9,
  }));

  const starSize = stars.geometry.getAttribute('aSize');
  const starAlpha = stars.geometry.getAttribute('aAlpha');
  const starDepth = stars.geometry.getAttribute('aDepth');
  seeds.forEach(({ y, depth }, i) => {
    starSize.setX(i, 1.6 + depth * 0.22);
    starAlpha.setX(i, (0.2 + depth * 0.045) * (1 - y * 0.8));
    starDepth.setX(i, depth);
  });

  let scale = 1;
  let origin = { x: 0, y: 0 };

  function layout() {
    const { width, height } = backHost.getBoundingClientRect();
    if (!width || !height) return;

    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    layers.forEach(({ renderer, comet }) => {
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      comet.material.uniforms.uPixelRatio.value = pixelRatio;
    });
    camera.right = width;
    camera.bottom = -height;
    camera.updateProjectionMatrix();
    stars.material.uniforms.uPixelRatio.value = pixelRatio;

    const position = stars.geometry.getAttribute('position');
    seeds.forEach(({ x, y }, i) => position.setXYZ(i, x * width, -y * height, 0));
    position.needsUpdate = true;
  }

  /** The portrait moves with scroll and the intro, so read its place every frame. */
  function locateOrbit() {
    const hostBox = backHost.getBoundingClientRect();
    const box = portrait.getBoundingClientRect();
    scale = box.width / ORBIT.frame.width;
    origin = {
      x: box.left - hostBox.left + (ORBIT.frame.offsetX + ORBIT.center.x) * scale,
      y: box.top - hostBox.top + (ORBIT.frame.offsetY + ORBIT.center.y) * scale,
    };
  }

  function placeComet({ comet }: typeof back, headAngle: number, near: boolean) {
    const position = comet.geometry.getAttribute('position');
    const size = comet.geometry.getAttribute('aSize');
    const alpha = comet.geometry.getAttribute('aAlpha');
    const cos = Math.cos(ORBIT.rotation);
    const sin = Math.sin(ORBIT.rotation);

    for (let i = 0; i < TRAIL_LENGTH; i++) {
      const angle = headAngle - i * 0.011;
      const along = Math.cos(angle) * ORBIT.radius.major;
      const across = Math.sin(angle) * ORBIT.radius.minor;
      const fade = 1 - i / TRAIL_LENGTH;
      const onThisSide = Math.sin(angle) >= 0 === near;
      position.setXYZ(
        i,
        origin.x + (along * cos - across * sin) * scale,
        -(origin.y + (along * sin + across * cos) * scale),
        0,
      );
      size.setX(i, (i === 0 ? 16 : 7 * fade + 1) * Math.max(scale, 0.7));
      alpha.setX(i, !onThisSide ? 0 : i === 0 ? 1 : fade * fade * 0.6);
    }
    position.needsUpdate = size.needsUpdate = alpha.needsUpdate = true;
  }

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const onPointerMove = (event: PointerEvent) => {
    pointer.targetX = (0.5 - event.clientX / window.innerWidth) * 3;
    pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 3;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const timer = new Timer();
  timer.connect(document);
  let angle = Math.PI * 1.75;

  function render(time: number) {
    timer.update(time);
    const delta = Math.min(timer.getDelta(), 0.05);

    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;
    stars.material.uniforms.uPointer.value = [pointer.x, pointer.y];
    stars.material.uniforms.uTime.value = timer.getElapsed();

    angle += (delta * Math.PI * 2) / LAP_SECONDS;
    locateOrbit();
    placeComet(back, angle, false);
    placeComet(front, angle, true);
    layers.forEach(({ renderer, scene }) => renderer.render(scene, camera));
  }

  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(backHost);

  // Only draw while the hero is on screen
  const visibility = new IntersectionObserver(([entry]) =>
    back.renderer.setAnimationLoop(entry.isIntersecting ? render : null),
  );
  visibility.observe(backHost);

  return () => {
    back.renderer.setAnimationLoop(null);
    visibility.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    timer.dispose();
    [stars, back.comet, front.comet].forEach((points) => {
      points.geometry.dispose();
      points.material.dispose();
    });
    layers.forEach(({ renderer }) => {
      renderer.dispose();
      renderer.domElement.remove();
    });
  };
}
