import React from 'react';
import { createRoot } from 'react-dom/client';
import './smoothScroll';
import ProjectDetail from './ProjectDetail.jsx';
import { getProject } from './projects.js';
import { revealWhenReady } from './loading';

function fadeNavigate(href) {
  const cover = document.createElement('div');
  cover.style.cssText =
    'position:fixed;inset:0;background:#000;opacity:0;z-index:60;pointer-events:none;transition:opacity 0.5s ease;';
  document.body.appendChild(cover);
  requestAnimationFrame(() => (cover.style.opacity = '1'));
  setTimeout(() => {
    window.location.href = href;
  }, 500);
}

const params = new URLSearchParams(location.search);
const project = getProject((params.get('p') || '').toLowerCase());

if (!project) {
  window.location.replace('/work.html');
} else {
  document.title = 'Mugen — ' + project.title.replace(/\n/g, ' ');
  createRoot(document.getElementById('project-root')).render(
    <ProjectDetail project={project} onBack={() => fadeNavigate('/work.html')} />
  );
}

const transitionCover = document.getElementById('transition-cover');
revealWhenReady(transitionCover);

const nav = document.querySelector('nav');
if (nav) {
  setTimeout(() => nav.classList.add('in-view'), 300);
}

document.querySelectorAll('nav a').forEach((a) => {
  const href = a.getAttribute('href') || '';
  if (!href || href === location.pathname || href.startsWith('#')) return;
  if (a.target === '_blank') return;
  a.addEventListener('click', (e) => {
    e.preventDefault();
    if (href === '/' || href.endsWith('/')) {
      sessionStorage.setItem('mugen-skip-intro', '1');
    }
    fadeNavigate(href);
  });
});
