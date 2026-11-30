import React from 'react';
import { createRoot } from 'react-dom/client';
import './smoothScroll';
import StimulatedSlider from './StimulatedSlider.jsx';
import { projects as projectImages } from './projects.js';
import { revealWhenReady } from './loading';

function App() {
  const [vw, setVw] = React.useState(
    typeof document !== 'undefined'
      ? document.documentElement.clientWidth
      : 1280
  );
  const [vh, setVh] = React.useState(
    typeof document !== 'undefined'
      ? document.documentElement.clientHeight
      : 900
  );

  React.useEffect(() => {
    let raf = 0;
    const onResize = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setVw(document.documentElement.clientWidth);
        setVh(document.documentElement.clientHeight);
      });
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const cardHeight = Math.round(Math.min(vh * 0.65, vw * 1.04));
  const cardWidth = Math.round(cardHeight * 0.75);
  const bottom = -Math.round(vh * 0.32);
  const gap = Math.round(vw * 0.022);
  const lift = Math.round(vh * (2 / 15));

  return (
    <StimulatedSlider
      images={projectImages}
      startSlide={1}
      showBackground={true}
      background="#000000"
      gap={gap}
      bottom={bottom}
      radius={0}
      cardWidth={cardWidth}
      cardHeight={cardHeight}
      maxScale={1.15}
      minScale={0.55}
      lift={lift}
      edgeOpacity={0.4}
      swipeEnabled={true}
      swipeSensitivity={70}
      swipeCooldown={200}
      easingResponsiveness={5}
    />
  );
}

const container = document.getElementById('slider-container');
const root = createRoot(container);
root.render(<App />);

const transitionCover = document.getElementById('transition-cover');
revealWhenReady(transitionCover);

const nav = document.querySelector('nav');
if (nav) {
  setTimeout(() => nav.classList.add('in-view'), 300);
}

function fadeNavigate(href) {
  const cover = document.createElement('div');
  cover.style.cssText =
    'position:fixed;inset:0;background:#000;opacity:0;z-index:60;pointer-events:none;transition:opacity 0.5s ease;';
  document.body.appendChild(cover);
  const slider = document.getElementById('slider-container');
  if (slider) {
    slider.style.transition = 'opacity 0.5s ease';
  }
  requestAnimationFrame(() => {
    if (slider) slider.style.opacity = '0';
    cover.style.opacity = '1';
  });
  setTimeout(() => {
    window.location.href = href;
  }, 500);
}

document.querySelectorAll('nav a').forEach((a) => {
  const href = a.getAttribute('href') || '';
  if (!href || href === location.pathname || href.startsWith('#')) return;
  a.addEventListener('click', (e) => {
    e.preventDefault();
    if (href === '/' || href.endsWith('/')) {
      sessionStorage.setItem('mugen-skip-intro', '1');
    }
    fadeNavigate(href);
  });
});
