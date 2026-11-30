import React from 'react';
import ProjectDetail from './ProjectDetail.jsx';

function wrapIndex(index, total) {
  return ((index % total) + total) % total;
}

const MAX_EDGE_GRAYSCALE = 0.65;

function getStartIndex(startSlide, total) {
  return Math.max(0, Math.min(Math.round(startSlide || 1) - 1, total - 1));
}

const defaultProps = {
  startSlide: 1,
  showBackground: true,
  background: '#000000',
  gap: 24,
  bottom: 22,
  radius: 0,
  cardWidth: 280,
  cardHeight: 380,
  maxScale: 1.15,
  minScale: 0.55,
  lift: 12,
  edgeOpacity: 0.4,
  swipeEnabled: true,
  swipeSensitivity: 45,
  swipeCooldown: 140,
  easingResponsiveness: 8,
};

export default function StimulatedSlider(props) {
  const p = { ...defaultProps, ...props };
  const containerRef = React.useRef(null);
  const cardRefs = React.useRef([]);
  const offsetRef = React.useRef(0);
  const targetOffsetRef = React.useRef(0);
  const wheelAmount = React.useRef(0);
  const lastSwipeTime = React.useRef(0);
  const touchStartX = React.useRef(null);
  const touchStartY = React.useRef(null);
  const [containerWidth, setContainerWidth] = React.useState(0);
  const [isInViewport, setIsInViewport] = React.useState(false);
  const [expandedIndex, setExpandedIndex] = React.useState(null);
  const [expandedRect, setExpandedRect] = React.useState(null);
  const expandProgressRef = React.useRef(0);
  const wakeRef = React.useRef(null);
  const overlayRef = React.useRef(null);
  const pendingExpandRef = React.useRef(null);
  const isClosingRef = React.useRef(false);

  const images = React.useMemo(() => (props.images || []).filter((img) => img?.src), [props.images]);
  const total = images.length;
  const step = p.cardWidth + p.gap;
  const setWidth = total > 0 ? total * step : 0;

  // Render a fixed, stable set of cards (several full cycles) with a viewport buffer.
  const cycles = React.useMemo(() => {
    if (total === 0) return 0;
    return Math.max(3, Math.ceil(1600 / (setWidth || 1)) + 2);
  }, [total, setWidth]);

  const cards = React.useMemo(() => {
    const arr = [];
    for (let c = 0; c < cycles; c++) {
      images.forEach((img, i) => {
        arr.push({ key: `c${c}-${i}`, image: img, originalIndex: i, baseIndex: c * total + i });
      });
    }
    return arr;
  }, [images, cycles, total]);

  React.useEffect(() => {
    const startIdx = getStartIndex(p.startSlide, total);
    offsetRef.current = startIdx * step;
    targetOffsetRef.current = offsetRef.current;
  }, [total, p.startSlide, step]);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setIsInViewport(true); return; }
    const obs = new IntersectionObserver(([e]) => setIsInViewport(e.isIntersecting), { threshold: 0.01 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const shouldAnimate = isInViewport;

  // Clip-path reveal: overlay starts clipped to the clicked card's rect, then expands to fullscreen.
  // On close, animates back to the card rect before unmounting.
  // On close, fades to black, then fades the cards back in.
  const closeExpanded = React.useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.transition = 'opacity 0.45s ease';
      overlay.style.opacity = '0';
      window.setTimeout(() => {
        isClosingRef.current = false;
        setExpandedIndex(null);
        setExpandedRect(null);
        const container = containerRef.current;
        if (container) {
          container.style.transition = 'opacity 0.5s ease';
          container.style.opacity = '0';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              container.style.opacity = '1';
            });
          });
        }
      }, 480);
    } else {
      isClosingRef.current = false;
      setExpandedIndex(null);
      setExpandedRect(null);
    }
  }, []);

  React.useEffect(() => {
    if (expandedIndex === null || !expandedRect || !overlayRef.current) return;
    isClosingRef.current = false;
    const overlay = overlayRef.current;
    const container = containerRef.current;
    if (!container) return;
    const ch = container.clientHeight;
    const cw = container.clientWidth;
    const top = expandedRect.top;
    const left = expandedRect.left;
    const right = cw - expandedRect.left - expandedRect.width;
    const bottom = ch - expandedRect.top - expandedRect.height;
    overlay.style.transition = 'clip-path 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease';
    overlay.style.opacity = '0';
    overlay.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px)`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        overlay.style.clipPath = 'inset(0 0 0 0)';
      });
    });
  }, [expandedIndex, expandedRect]);

  const moveBy = React.useCallback((amt) => {
    targetOffsetRef.current += amt * step;
    wakeRef.current?.();
  }, [step]);

  React.useEffect(() => {
    if (!shouldAnimate) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeExpanded();
      if (e.key === 'ArrowLeft' && expandedIndex === null) moveBy(-1);
      if (e.key === 'ArrowRight' && expandedIndex === null) moveBy(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shouldAnimate, moveBy, closeExpanded, expandedIndex]);

  const handleWheel = React.useCallback((e) => {
    if (!p.swipeEnabled || total < 2) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 1) return;
    e.preventDefault();
    wheelAmount.current += delta;
    const now = Date.now();
    if (Math.abs(wheelAmount.current) >= p.swipeSensitivity && now - lastSwipeTime.current > p.swipeCooldown) {
      moveBy(wheelAmount.current > 0 ? 1 : -1);
      wheelAmount.current = 0;
      lastSwipeTime.current = now;
    }
  }, [total, moveBy, p.swipeSensitivity, p.swipeCooldown, p.swipeEnabled]);

  const handleTouchStart = React.useCallback((e) => {
    if (!p.swipeEnabled || total < 2 || expandedIndex !== null) return;
    const t = e.touches ? e.touches[0] : e.changedTouches[0];
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
  }, [p.swipeEnabled, total, expandedIndex]);

  const handleTouchMove = React.useCallback((e) => {
    if (touchStartX.current === null || expandedIndex !== null) return;
    const t = e.touches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      e.preventDefault();
    }
  }, [expandedIndex]);

  const handleTouchEnd = React.useCallback((e) => {
    if (touchStartX.current === null || expandedIndex !== null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    const now = Date.now();
    if (now - lastSwipeTime.current <= p.swipeCooldown) return;
    moveBy(dx < 0 ? 1 : -1);
    lastSwipeTime.current = now;
  }, [total, moveBy, p.swipeSensitivity, p.swipeCooldown, expandedIndex]);

  // Single rAF loop — continuous pixel offset + per-card modulo wrap. No React state
  // per frame, so motion stays smooth and infinitely seamless.
  React.useEffect(() => {
    if (!shouldAnimate || containerWidth === 0 || total === 0) return;

    const screenCenter = containerWidth / 2;
    const refX = screenCenter - p.cardWidth / 2;
    const scaleRange = p.maxScale - p.minScale;
    let rafId = 0;
    let last = performance.now();

    const update = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const isExpanded = expandedIndex !== null;
      const targetProgress = isExpanded ? 1 : 0;
      expandProgressRef.current += (targetProgress - expandProgressRef.current) * Math.min(1, dt * 14);
      const expandProgress = expandProgressRef.current;

      if (!isExpanded && expandProgress < 0.01) {
        expandProgressRef.current = 0;
      }

      const diff = targetOffsetRef.current - offsetRef.current;
      if (!isExpanded) {
        offsetRef.current += diff * Math.min(1, dt * p.easingResponsiveness);
      }

      const currentOffset = offsetRef.current;
      const wrapLength = setWidth;
      const halfWrap = wrapLength / 2;

      let pendingEl = null;
      let pendingDist = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const baseX = cards[i].baseIndex * step;
        let signed = ((baseX - currentOffset) % wrapLength + wrapLength) % wrapLength;
        if (signed > halfWrap) signed -= wrapLength;
        const x = refX + signed;
        const cardCenter = x + p.cardWidth / 2;
        const dist = Math.abs(cardCenter - screenCenter);
        const cardDist = step > 0 ? dist / step : 0;
        const t = Math.max(0, Math.min(1, 1 - dist / (containerWidth * 0.5)));

        const gray = Math.round(MAX_EDGE_GRAYSCALE * Math.min(cardDist, 1) * 50) / 50;
        if (el.dataset.gray !== String(gray)) {
          el.style.filter = gray > 0 ? `grayscale(${gray})` : '';
          el.dataset.gray = String(gray);
        }

        if (pendingExpandRef.current !== null && cards[i].originalIndex === pendingExpandRef.current && dist < pendingDist) {
          pendingDist = dist;
          pendingEl = el;
        }

        if (isExpanded && cards[i].originalIndex !== expandedIndex) {
          el.style.opacity = String(p.edgeOpacity * (1 - expandProgress));
          el.style.zIndex = '0';
          continue;
        }

        const opacity = p.edgeOpacity + (1 - p.edgeOpacity) * t;
        const liftT = Math.max(0, 1 - cardDist / 2.2);
        const liftEase = liftT * liftT * (3 - 2 * liftT);
        let y = -p.lift * liftEase;
        const cardOpacity = isExpanded ? (cards[i].originalIndex === expandedIndex ? 1 - expandProgress : 0) : opacity;
        el.style.opacity = String(cardOpacity);
        el.style.zIndex = isExpanded ? '0' : String(Math.round(t * 100));

        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      if (
        Math.abs(targetOffsetRef.current - offsetRef.current) < 0.05 &&
        Math.abs(targetProgress - expandProgressRef.current) < 0.001
      ) {
        offsetRef.current = targetOffsetRef.current;
        expandProgressRef.current = targetProgress;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(update);
    };

    const wake = () => {
      if (rafId || !shouldAnimate || document.hidden) return;
      last = performance.now();
      rafId = requestAnimationFrame(update);
    };
    wakeRef.current = wake;
    const onVisibility = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener('visibilitychange', onVisibility);

    wake();
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      wakeRef.current = null;
    };
  }, [shouldAnimate, containerWidth, cards, total, setWidth, step, p.cardWidth, p.lift, p.edgeOpacity, p.easingResponsiveness, expandedIndex]);

  if (total === 0) return null;

  const edgeStyle = (side) => ({
    position: 'absolute', top: 0, bottom: 0, [side]: 0,
    zIndex: 120, width: '18%', border: 0, padding: 0,
    background: 'transparent', cursor: 'pointer',
    outline: 'none', WebkitTapHighlightColor: 'transparent',
  });

  const arrowBadgeStyle = (side) => ({
    position: 'absolute', top: '50%', [side]: '2vw',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    width: 48, height: 48,
    color: '#F2EEE7', opacity: 1,
    background: 'rgba(0,0,0,0.5)',
    border: '1px solid rgba(242,238,231,0.55)',
    borderRadius: '50%',
    boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
  });

  const arrowIconStyle = (side) => ({
    display: 'block', width: 30, height: 30,
    transform: side === 'left' ? 'rotate(180deg)' : 'none',
  });

  return (
    <div ref={containerRef}
      onWheel={shouldAnimate && expandedIndex === null ? handleWheel : undefined}
      onTouchStart={shouldAnimate && expandedIndex === null ? handleTouchStart : undefined}
      onTouchMove={shouldAnimate && expandedIndex === null ? handleTouchMove : undefined}
      onTouchEnd={shouldAnimate && expandedIndex === null ? handleTouchEnd : undefined}
      style={{
        ...props.style, position: 'relative', width: '100%', height: '100%',
        minHeight: 'min(320px, 100svh)', overflow: 'hidden', touchAction: 'pan-y',
        background: p.showBackground ? p.background : 'transparent',
        fontFamily: 'var(--font-body)',
      }}>
      {expandedIndex === null && (
        <button aria-label="Previous slide" onClick={() => moveBy(-1)} style={edgeStyle('left')}>
          <span style={arrowBadgeStyle('left')}>
            <svg viewBox="0 0 24 24" style={arrowIconStyle('left')} aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      )}
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }}>
        {cards.map((card, i) => (
          <button
            key={card.key}
            ref={(el) => { cardRefs.current[i] = el; }}
            type="button"
            aria-label={`Open ${card.image.alt || `slide ${card.originalIndex + 1}`}`}
            onClick={(e) => {
              if (expandedIndex === null) {
                const featureIndex = wrapIndex(Math.round(offsetRef.current / step), total);
                if (card.originalIndex === featureIndex) {
                  const el = e.currentTarget;
                  const containerRect = containerRef.current.getBoundingClientRect();
                  const rect = el.getBoundingClientRect();
                  setExpandedRect({
                    top: rect.top - containerRect.top,
                    left: rect.left - containerRect.left,
                    width: rect.width,
                    height: rect.height,
                  });
                  setExpandedIndex(card.originalIndex);
                } else {
                  // Scroll it to the center first, then expand once it becomes the feature card.
                  pendingExpandRef.current = card.originalIndex;
                  let delta = card.originalIndex - featureIndex;
                  if (delta > total / 2) delta -= total;
                  if (delta < -total / 2) delta += total;
                  targetOffsetRef.current += delta * step;
                }
              }
            }}
            style={{
              position: 'absolute', left: 0, bottom: p.bottom,
              width: p.cardWidth, height: p.cardHeight,
              border: 0, padding: 0, background: 'transparent', cursor: 'pointer',
              willChange: 'transform, opacity',
            }}
          >
            <span style={{
              position: 'relative', display: 'block', width: '100%', height: '100%',
              overflow: 'hidden', borderRadius: p.radius, background: '#000000',
              boxShadow: '0 0 0 1px rgba(0,0,0,.02), 0 16px 32px rgba(0,0,0,.06)',
            }}>
              <img src={card.image.src} alt={card.image.alt || ''} loading={i < 3 ? 'eager' : 'lazy'} decoding="async"
                draggable={false}
                style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
              />
            </span>
          </button>
        ))}
      </div>
      {expandedIndex !== null && expandedRect && images[wrapIndex(expandedIndex, total)] && (
        <div
          ref={overlayRef}
          onClick={closeExpanded}
          data-lenis-prevent=""
          data-lenis-prevent-wheel=""
          data-lenis-prevent-touch=""
          style={{
            position: 'absolute', inset: 0, zIndex: 200,
            overflowY: 'auto', overflowX: 'hidden', touchAction: 'pan-y',
            background: '#000',
            transition: 'clip-path 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: 'default',
          }}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <ProjectDetail
              project={images[wrapIndex(expandedIndex, total)]}
              onBack={closeExpanded}
            />
          </div>
        </div>
      )}
      {expandedIndex === null && (
        <button aria-label="Next slide" onClick={() => moveBy(1)} style={edgeStyle('right')}>
          <span style={arrowBadgeStyle('right')}>
            <svg viewBox="0 0 24 24" style={arrowIconStyle('right')} aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}