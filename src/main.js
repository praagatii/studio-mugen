import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import gsap from 'gsap';
import { waitForPageReady } from './loading';
import { lenis } from './smoothScroll';

const container = document.getElementById('app');
const loadingEl = document.getElementById('loading');
let sceneCanvas = null;

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

const scene = new THREE.Scene();
scene.background = null;

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
scene.add(new THREE.HemisphereLight(0xffffff, 0x000000, 0.4));

const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(-6.378669207140194, 2.668078746464265, 12.419996963209579);
if (isMobile) {
  camera.fov = 70;
  camera.updateProjectionMatrix();
}

const renderer = new THREE.WebGLRenderer({
  antialias: !isMobile,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
container.appendChild(renderer.domElement);
sceneCanvas = renderer.domElement;

const RENDER_MODE = new URLSearchParams(location.search).has('render');
if (RENDER_MODE) {
  renderer.setSize(1080, 1920, false);
  camera.aspect = 1080 / 1920;
  camera.updateProjectionMatrix();
  document.querySelectorAll('#nav, #content, #loading').forEach((el) => el.style.display = 'none');
  document.documentElement.classList.remove('is-loading');
}

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 1;
controls.update();
controls.enabled = false;
controls.autoRotate = false;
renderer.domElement.style.touchAction = 'pan-y';

lenis.stop();

const skipIntro = sessionStorage.getItem('mugen-skip-intro') === '1';
let sceneLocked = false;

const transitionCover = document.getElementById('transition-cover');
let pageReady = false;
let modelReady = false;
let experienceStarted = false;

function startExperience() {
  if (experienceStarted || !pageReady || !modelReady) return;
  experienceStarted = true;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      loadingEl.classList.add('hidden');
      setTimeout(() => document.documentElement.classList.remove('is-loading'), 650);
    });
  });

  if (skipIntro) {
    introStart = -1;
    camera.position.copy(CAMERA_END);
    controls.enabled = true;
    controls.autoRotate = true;
    controls.update();
    lenis.start();
    const h1 = document.querySelector('.hero h1');
    if (h1) h1.classList.add('in-view');
    const lede = document.querySelector('.hero .lede');
    if (lede) lede.classList.add('in-view');
    const nav = document.getElementById('nav');
    if (nav) nav.classList.add('in-view');
    document.documentElement.classList.add('hero-ready');
    sessionStorage.removeItem('mugen-skip-intro');
    if (transitionCover) {
      gsap
        .timeline({
          onComplete: () => {
            sceneLocked = false;
            applySceneShift();
          },
        })
        .to(container, { scale: 1, duration: 1.0, ease: 'power2.out' }, 0)
        .to(transitionCover, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0);
    }
  } else {
    introStart = performance.now();
  }
}

waitForPageReady().then(() => {
  pageReady = true;
  measureGeometry();
  applySceneShift();
  startExperience();
});

if (transitionCover) {
  if (skipIntro) {
    sceneLocked = true;
    gsap.set(container, { scale: 5, transformOrigin: 'center center' });
  } else {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        transitionCover.classList.add('gone');
      });
    });
  }
}

const INTRO_DURATION = 3200;
const CAMERA_END = new THREE.Vector3(-6.378669207140194, 2.668078746464265, 12.419996963209579);
const CAMERA_RADIUS = CAMERA_END.length();
const thetaEnd = Math.acos(CAMERA_END.y / CAMERA_RADIUS);
const phiEnd = Math.atan2(CAMERA_END.z, CAMERA_END.x);
const thetaStart = 0.6;
const phiStart = phiEnd - Math.PI * 3;
let introStart = -1;
let model = null;
let modelBasePos = null;

const orbHit = document.createElement('div');
orbHit.id = 'orb-hit';
container.appendChild(orbHit);
orbHit.addEventListener('click', () => {
  orbLabel.classList.remove('is-visible');
  navigateWithTransition('/work.html');
});

const orbLabel = document.createElement('div');
orbLabel.id = 'orb-label';
const orbLabelText = document.createElement('span');
orbLabelText.textContent = 'view more';
const orbLabelLine = document.createElement('span');
orbLabelLine.className = 'orb-label-line';
orbLabel.append(orbLabelText, orbLabelLine);
document.body.appendChild(orbLabel);

let orbRadiusWorld = 0;

function sizeOrbHit() {
  if (!orbRadiusWorld) return;
  const halfHeight = CAMERA_RADIUS * Math.tan((camera.fov * Math.PI) / 360);
  const diameter = (orbRadiusWorld / halfHeight) * window.innerHeight;
  orbHit.style.width = `${diameter}px`;
  orbHit.style.height = `${diameter}px`;
}

const ORB_SPEED_BASE = 1;
const ORB_SPEED_MAX = 30;
const scrollTargets = [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(3.2, 0.6, -0.8),
  new THREE.Vector3(-3.4, -0.4, 0.9),
  new THREE.Vector3(0.8, 2.2, -1.6),
  new THREE.Vector3(-1.5, -1.8, 1.2),
];
const scrollCurve = new THREE.CatmullRomCurve3(scrollTargets);
let lastScrollY = 0;
let orbSpeedTarget = ORB_SPEED_BASE;

const geometry = {
  ready: false,
  hasBounds: false,
  vh: window.innerHeight,
  maxScroll: 0,
  sceneEnd: 0,
  zoomY: 0,
  carouselEnd: 0,
  diffStart: 0,
  diffEnd: 0,
  snapTargets: []
};

const SCENE_SHIFT_VW = 28;
const DOCK_SCALE = 0.24;
const SCENE_ZOOM = 30;
const ZOOM_DURATION = 1.2;
function getSceneShiftFactor() {
  const vh = window.innerHeight;
  const start = vh * 0.4;
  const end = vh * 1.2;
  const p = (window.scrollY - start) / (end - start);
  return Math.max(0, Math.min(1, p));
}
function measureGeometry() {
  const vh = window.innerHeight;
  const gapEl = document.getElementById('scene-gap');
  geometry.vh = vh;
  geometry.maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
  geometry.hasBounds = false;

  if (gapEl) {
    const end = gapEl.getBoundingClientRect().top + window.scrollY;
    const pinSpan = carouselPinSpan(gapEl);
    geometry.sceneEnd = end;
    geometry.zoomY = end + pinSpan;
    geometry.carouselEnd = end + pinSpan;
    geometry.hasBounds = true;
  } else {
    const diffEl = document.getElementById('difference');
    if (diffEl) {
      const end = diffEl.offsetTop + diffEl.offsetHeight - vh * 0.4;
      geometry.sceneEnd = end;
      geometry.zoomY = end;
      geometry.carouselEnd = end;
      geometry.hasBounds = true;
    }
  }

  const diffEl = document.getElementById('difference');
  if (diffEl) {
    const top = diffEl.offsetTop;
    geometry.diffStart = top + diffEl.offsetHeight * 0.1;
    geometry.diffEnd = top + diffEl.offsetHeight * 0.85;
  } else {
    geometry.diffStart = vh * 0.9;
    geometry.diffEnd = vh * 1.9;
  }

  geometry.snapTargets = Array.from(document.querySelectorAll('#content > section'))
    .map((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const target = top + el.offsetHeight / 2 - vh / 2;
      return Math.max(0, Math.min(target, geometry.maxScroll));
    })
    .sort((a, b) => a - b);
  geometry.ready = true;
}

function sceneBounds() {
  if (!geometry.ready) measureGeometry();
  if (!geometry.hasBounds) return null;
  return {
    end: geometry.sceneEnd,
    zoom: geometry.zoomY,
    carouselEnd: geometry.carouselEnd,
  };
}
let themeProgress = -1;
let sceneHidden = false;
const zoomState = { p: 0 };
let zoomTriggered = false;
let zoomArmed = true;
let zoomTween = null;
let zoomAnimating = false;
let zoomCooldownUntil = 0;
let snapTimer = null;
let snapBusy = false;

function clamp01(value) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function smoothstep(value) {
  return value * value * (3 - 2 * value);
}

const DARK_BG = [0, 0, 0];
const LIGHT_BG = [242, 238, 231];
const LIGHT_TEXT = [242, 238, 231];
const DARK_TEXT = [10, 10, 10];

function mixRgb(a, b, t) {
  return a.map((value, index) => Math.round(value + (b[index] - value) * t));
}

function rgbString(color) {
  return `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
}

function rgbaString(color, alpha) {
  return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
}

function applyTheme(progress) {
  const root = document.documentElement.style;
  const bg = mixRgb(DARK_BG, LIGHT_BG, progress);
  const fg = mixRgb(LIGHT_TEXT, DARK_TEXT, progress);
  root.setProperty('--theme-progress', progress.toFixed(3));
  root.setProperty('--theme-bg', rgbString(bg));
  root.setProperty('--theme-fg', rgbString(fg));
  root.setProperty('--theme-muted', rgbaString(fg, 0.65));
  root.setProperty('--theme-soft', rgbaString(fg, 0.55));
  root.setProperty('--theme-card', rgbaString(fg, 0.03));
}

function carouselPinSpan(gapEl) {
  const rootEl = document.getElementById('carousel-root');
  if (!rootEl) return Math.max(0, gapEl.offsetHeight - window.innerHeight);
  const rootTop = parseFloat(getComputedStyle(rootEl).top) || 0;
  return Math.max(0, gapEl.offsetHeight - rootEl.offsetHeight - rootTop);
}

function differenceCenterBounds() {
  if (!geometry.ready) measureGeometry();
  return { start: geometry.diffStart, end: geometry.diffEnd };
}

function runZoomTween(target) {
  if (zoomTween) zoomTween.kill();
  if (snapTimer) clearTimeout(snapTimer);
  snapTimer = null;
  zoomCooldownUntil = performance.now() + ZOOM_DURATION * 1000 + 900;
  zoomAnimating = true;
  lastScrollY = window.scrollY;
  orbSpeedTarget = ORB_SPEED_BASE;
  zoomTween = gsap.to(zoomState, {
    p: target,
    duration: ZOOM_DURATION,
    ease: 'power3.inOut',
    onUpdate: applySceneShift,
    onComplete: () => {
      zoomAnimating = false;
      zoomCooldownUntil = performance.now() + 900;
      zoomTween = null;
      lastScrollY = window.scrollY;
      orbSpeedTarget = ORB_SPEED_BASE;
      if (target === 0) {
        zoomTriggered = false;
        zoomArmed = true;
      }
      applySceneShift();
    },
  });
}

function applySceneShift() {
  if (sceneLocked) return;
  const target = getSceneShiftFactor() * SCENE_SHIFT_VW;
  const bounds = sceneBounds();
  if (!bounds) return;
  const { end: sceneEndY, zoom: zoomY, carouselEnd: carouselEndY } = bounds;

  const vh = geometry.vh || window.innerHeight;
  const scrollY = window.scrollY;
  if (!zoomAnimating && !zoomTriggered && !zoomArmed && scrollY < zoomY - vh * 0.08) {
    zoomArmed = true;
  }
  if (!zoomAnimating && zoomArmed && !zoomTriggered && scrollY >= zoomY) {
    zoomTriggered = true;
    zoomArmed = false;
    runZoomTween(1);
  } else if (!zoomAnimating && zoomTriggered && scrollY < carouselEndY - 2) {
    zoomTriggered = false;
    runZoomTween(0);
  }
  const centerBounds = differenceCenterBounds();
  const centerP = smoothstep(
    clamp01((scrollY - centerBounds.start) / Math.max(1, centerBounds.end - centerBounds.start))
  );
  const zoomP = zoomState.p;
  const themeP = zoomP;
  const baseScale = 1 + (DOCK_SCALE - 1) * centerP;
  const zoomScale = baseScale * Math.pow(SCENE_ZOOM / baseScale, zoomP);
  const fadeP = smoothstep(clamp01((zoomP - 0.8) / 0.2));

  gsap.set(container, {
    xPercent: target * (1 - centerP),
    x: 0,
    y: 0,
    scale: zoomScale,
    opacity: 1,
    transformOrigin: 'center center',
  });
  if (sceneCanvas) sceneCanvas.style.opacity = String(1 - fadeP);
  sceneHidden = fadeP >= 0.999;

  if (Math.abs(themeP - themeProgress) > 0.001) {
    themeProgress = themeP;
    applyTheme(themeP);
  }
  orbHit.style.pointerEvents = zoomP > 0.5 ? 'none' : 'auto';
  const labelVisible = scrollY >= sceneEndY - vh * 0.1 && scrollY <= carouselEndY + vh * 0.15;
  orbLabel.classList.toggle('is-visible', labelVisible);
}

function onScroll() {
  const delta = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY;
  const velocity = Math.abs(delta);
  const dir = delta >= 0 ? 1 : -1;
  orbSpeedTarget =
    dir * (ORB_SPEED_BASE + Math.min(velocity * 0.35, ORB_SPEED_MAX - ORB_SPEED_BASE));
  applySceneShift();
}

lenis.on('scroll', onScroll);
measureGeometry();
applySceneShift();

function sectionSnapTargets() {
  if (!geometry.ready) measureGeometry();
  return geometry.snapTargets.slice();
}

function scheduleSectionSnap() {
  if (!experienceStarted || introStart >= 0 || snapBusy) return;
  if (performance.now() < zoomCooldownUntil) return;
  if (document.documentElement.classList.contains('menu-open')) return;
  if (document.querySelector('[data-lenis-prevent]')) return;
  if (zoomAnimating || (zoomTween && zoomTween.isActive && zoomTween.isActive())) return;
  if (snapTimer) clearTimeout(snapTimer);
  snapTimer = setTimeout(() => {
    snapTimer = null;
    if (snapBusy || introStart >= 0 || performance.now() < zoomCooldownUntil) return;
    if (document.documentElement.classList.contains('menu-open')) return;
    const targets = sectionSnapTargets();
    if (!targets.length) return;
    const y = window.scrollY;
    let best = targets[0];
    for (const target of targets) {
      if (Math.abs(target - y) < Math.abs(best - y)) best = target;
    }
    if (Math.abs(best - y) < 4) return;
    snapBusy = true;
    lenis.scrollTo(best, {
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    setTimeout(() => {
      snapBusy = false;
    }, 1000);
  }, 180);
}

lenis.on('scroll', scheduleSectionSnap);

function navigateWithTransition(dest) {
  const cover = document.createElement('div');
  cover.style.cssText =
    'position:fixed;inset:0;background:#000;opacity:0;z-index:60;pointer-events:none;';
  document.body.appendChild(cover);
  const nav = document.getElementById('nav');
  const tl = gsap.timeline({
    onComplete: () => {
      window.location.href = dest;
    },
  });
  if (nav) {
    tl.to(nav, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
    }, 0);
  }
  tl.to(container, {
    scale: 5,
    transformOrigin: 'center center',
    duration: 1.0,
    ease: 'power2.in',
  });
  tl.to(cover, {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.in',
  }, 0.6);
}

document.querySelectorAll('#nav a').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href') || '';
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) lenis.scrollTo(target, { duration: 1.4 });
      return;
    }
    if (!href || href === location.pathname) return;
    e.preventDefault();
    navigateWithTransition(href);
  });
});

function easeInOutCubic(t) {  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function setCameraPosition(theta, phi) {
  camera.position.set(
    CAMERA_RADIUS * Math.sin(theta) * Math.cos(phi),
    CAMERA_RADIUS * Math.cos(theta),
    CAMERA_RADIUS * Math.sin(theta) * Math.sin(phi)
  );
}

// Nebula image: used as the scene background AND as the environment
// reflection on the sphere. No lights are added to the scene.
new THREE.TextureLoader().load('/media/nebulla.png', (tex) => {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(tex);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 2;
  pmrem.dispose();
});

new GLTFLoader().load(
  '/blackhole_speareffect.glb',
  (gltf) => {
    model = gltf.scene;
    model.scale.set(0.05, 0.05, 0.05);
    model.position.set(-1.7492499899935723, 69.04655085519266, -32.439300227744084);
    model.rotation.set(0, 0, 0);
    modelBasePos = model.position.clone();
    model.traverse((child) => {
      if (!child.isMesh) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const material of mats) {
        material.map = null;
        material.specularMap = null;
        material.normalMap = null;
        material.roughnessMap = null;
        material.metalnessMap = null;
        material.emissiveMap = null;
        material.aoMap = null;
        material.bumpMap = null;
        material.displacementMap = null;

        material.color.set(0x000000);
        material.metalness = 0.6;
        material.roughness = 0;
        material.envMapIntensity = 2.6;
        material.needsUpdate = true;
      }
    });

    scene.add(model);
    const bounds = new THREE.Box3().setFromObject(model);
    const boundsSize = bounds.getSize(new THREE.Vector3());
    orbRadiusWorld = Math.max(boundsSize.x, boundsSize.y, boundsSize.z) / 2;
    sizeOrbHit();
    modelReady = true;
    startExperience();
    if (RENDER_MODE) {
      setTimeout(startRenderCapture, 400);
    }
  },
  undefined,
  (err) => {
    console.error('Failed to load model:', err);
    loadingEl.textContent = 'Failed to load model';
    loadingEl.classList.add('hidden');
    setTimeout(() => document.documentElement.classList.remove('is-loading'), 650);
  }
);

document.fonts.load('900px Anton');

let resizeRaf = 0;
const applyViewportResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  sizeOrbHit();
  measureGeometry();
  applySceneShift();
};
const scheduleResize = () => {
  if (resizeRaf) return;
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    applyViewportResize();
  });
};
window.addEventListener('resize', scheduleResize);
window.addEventListener('orientationchange', scheduleResize);

let measureRaf = 0;
const scheduleMeasure = () => {
  if (measureRaf) return;
  measureRaf = requestAnimationFrame(() => {
    measureRaf = 0;
    measureGeometry();
    applySceneShift();
  });
};
const contentEl = document.getElementById('content');
if (contentEl && 'ResizeObserver' in window) {
  new ResizeObserver(scheduleMeasure).observe(contentEl);
}

function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

const VIDEO_FPS = 60;
const VIDEO_DURATION = 15;
const INTRO_T = 3.2;

function startRenderCapture() {
  controls.enabled = true;
  const stream = renderer.domElement.captureStream(VIDEO_FPS);
  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((t) =>
    MediaRecorder.isTypeSupported(t)
  );
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 16_000_000 });
  const chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.onstop = () => downloadBlob(new Blob(chunks, { type: 'video/webm' }), 'mugen.webm');
  rec.start(250);

  let t = 0;
  let last = performance.now();
  let acc = 0;
  let prevS = 0;

  function updateScene(vt) {
    if (vt < INTRO_T) {
      const e = easeInOutCubic(vt / INTRO_T);
      setCameraPosition(
        thetaStart + (thetaEnd - thetaStart) * e,
        phiStart + (phiEnd - phiStart) * e
      );
      camera.lookAt(0, 0, 0);
      if (model && modelBasePos) model.position.copy(modelBasePos);
      prevS = 0;
      return;
    }
    const local = (vt - INTRO_T) / (VIDEO_DURATION - INTRO_T);
    const s = 0.5 - 0.5 * Math.cos(local * Math.PI * 2);
    const ds = s - prevS;
    prevS = s;
    const dir = ds >= 0 ? 1 : -1;
    const speed = ORB_SPEED_BASE + Math.min(Math.abs(ds) * 4000, ORB_SPEED_MAX);
    controls.autoRotate = true;
    controls.autoRotateSpeed += (dir * speed - controls.autoRotateSpeed) * 0.12;
    if (model && modelBasePos) model.position.copy(modelBasePos).add(scrollCurve.getPoint(s));
    controls.update();
  }

  function frame() {
    const now = performance.now();
    const dtms = Math.min(now - last, 100);
    last = now;
    acc += dtms;
    const frameDur = 1000 / VIDEO_FPS;
    while (acc >= frameDur) {
      acc -= frameDur;
      t += 1 / VIDEO_FPS;
      updateScene(t);
    }
    renderer.render(scene, camera);
    if (t >= VIDEO_DURATION) {
      setTimeout(() => rec.stop(), 400);
      return;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function animate() {
  requestAnimationFrame(animate);
  if (document.hidden || sceneHidden) return;

  if (introStart >= 0) {
    const t = Math.min((performance.now() - introStart) / INTRO_DURATION, 1);
    const eased = easeInOutCubic(t);
    setCameraPosition(
      thetaStart + (thetaEnd - thetaStart) * eased,
      phiStart + (phiEnd - phiStart) * eased
    );
    camera.lookAt(0, 0, 0);
    if (t >= 1) {
      introStart = -1;
      camera.position.copy(CAMERA_END);
      controls.enabled = true;
      controls.autoRotate = true;
      controls.update();
      lenis.start();
      const h1 = document.querySelector('.hero h1');
      if (h1) h1.classList.add('in-view');
      const lede = document.querySelector('.hero .lede');
      if (lede) lede.classList.add('in-view');
      const nav = document.getElementById('nav');
      if (nav) nav.classList.add('in-view');
      document.documentElement.classList.add('hero-ready');
    }
  } else {
    controls.update();
  }

  controls.autoRotateSpeed += (orbSpeedTarget - controls.autoRotateSpeed) * 0.08;
  orbSpeedTarget += (ORB_SPEED_BASE - orbSpeedTarget) * 0.08;

  renderer.render(scene, camera);
}

if (!RENDER_MODE) {
  animate();
}

const allSections = Array.from(document.querySelectorAll('#content section'));
allSections.forEach((el) => {
  if (el.id !== 'home') el.classList.add('reveal');
});
const revealEls = allSections.filter((el) => el.id !== 'home');
const revealIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in-view');
      revealIO.unobserve(e.target);
      setTimeout(() => {
        e.target.style.willChange = 'auto';
      }, 1300);
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => revealIO.observe(el));
