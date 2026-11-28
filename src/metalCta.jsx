import React from 'react';
import { createRoot } from 'react-dom/client';
import { MetalFx } from 'metal-fx';

function MetalCta({ href, style }) {
  return (
    <MetalFx
      preset="gold"
      theme="dark"
      variant="button"
      strength={0.9}
      normalizeHostStyles={false}
      style={style}
    >
      <a className="cta" href={href} target="_blank" rel="noopener">
        Start a Project
      </a>
    </MetalFx>
  );
}

function mountCta(id, style) {
  const root = document.getElementById(id);
  if (!root) return;
  const href =
    root.dataset.href ||
    'https://wa.me/918123183649?text=Hi%20MUGEN%2C%20I%27d%20like%20to%20start%20a%20project.';
  createRoot(root).render(<MetalCta href={href} style={style} />);
}

mountCta('cta-root', { justifySelf: 'end' });
mountCta('mobile-cta-root', { width: 'max-content' });

const finalEl = document.getElementById('final-cta-root');
if (finalEl) {
  const link = finalEl.querySelector('.cta-link');
  const href = (link && link.getAttribute('href')) || '#home';
  const label = link ? link.innerHTML : 'Start Something &rarr;';
  if (link) link.remove();
  createRoot(finalEl).render(
    <MetalFx
      preset="gold"
      theme="dark"
      variant="button"
      strength={0.9}
      normalizeHostStyles={false}
    >
      <a className="cta-link" href={href} dangerouslySetInnerHTML={{ __html: label }} />
    </MetalFx>
  );
}
