import React from 'react';
import { createRoot } from 'react-dom/client';
import { MetalFx } from 'metal-fx';

document.querySelectorAll('.service-card').forEach((card) => {
  const inner = card.querySelector('.service-inner');
  if (!inner) return;
  const title = inner.querySelector('h3');
  const body = inner.querySelector('p');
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
});
