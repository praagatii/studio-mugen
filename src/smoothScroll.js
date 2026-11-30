import Lenis from 'lenis';
import gsap from 'gsap';
import 'lenis/dist/lenis.css';

gsap.ticker.fps(120);
gsap.ticker.lagSmoothing(0);

export const lenis = new Lenis({
  lerp: 0.12,
  smoothWheel: true,
  syncTouch: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.1,
  autoRaf: false,
});

window.__lenis = lenis;

gsap.ticker.add((time) => {
  if (!document.hidden) lenis.raf(time * 1000);
});
