import React from 'react';
import { createRoot } from 'react-dom/client';
import { MetalFx } from 'metal-fx';

const mountCard = (card) => {
  if (card.dataset.metalReady === '1') return;
  const inner = card.querySelector('.service-inner');
  if (!inner) return;
  card.dataset.metalReady = '1';
  const title = inner.querySelector('h3');
  const body = inner.querySelector('p');
  setTimeout(() => {
    card.style.willChange = 'auto';
  }, 1600);
  const mount = document.createElement('div');
  mount.className = 'service-metal';
  card.appendChild(mount);
  inner.remove();
  createRoot(mount).render(
    <MetalFx
      preset="gold"
      theme="dark"
      variant="button"
      strength={0.9}
      normalizeHostStyles={false}
    >
      <div className="service-inner">
        <h3>{title ? title.textContent : ''}</h3>
        <p>{body ? body.textContent : ''}</p>
      </div>
    </MetalFx>
  );
};

const cards = Array.from(document.querySelectorAll('.service-card'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        mountCard(entry.target);
      });
    },
    { rootMargin: '25% 0px' }
  );
  cards.forEach((card) => observer.observe(card));
} else {
  cards.forEach(mountCard);
}
