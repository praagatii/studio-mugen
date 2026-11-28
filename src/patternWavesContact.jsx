import React from 'react';
import { createRoot } from 'react-dom/client';
import PatternWaves from './PatternWaves';

function ContactPattern() {
  return (
    <PatternWaves
      preset="pond"
      color="#F2EEE7"
      backgroundColor="#000000"
      fade="edges"
      fadeSize={0.65}
      interactive
      cursorSize={40}
      cursorStrength={0.75}
      wave="ripple"
      markSize={0.55}
      depth={0.65}
      shine={1.2}
      speed={0.6}
      direction={35}
      opacity={0.18}
    />
  );
}

const mountPoint = document.getElementById('pattern-waves-root');
if (mountPoint) {
  createRoot(mountPoint).render(<ContactPattern />);
}
