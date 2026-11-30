import React from 'react';
import { createRoot } from 'react-dom/client';
import PatternWaves from './PatternWaves';

function LightSectionPattern() {
  return (
    <PatternWaves
      preset="pond"
      color="#000000"
      backgroundColor="#ffffff"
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
      opacity={0.32}
      paused={true}
    />
  );
}

const mountPoint = document.getElementById('pattern-waves-root');
if (mountPoint) {
  createRoot(mountPoint).render(<LightSectionPattern />);
}
