import React from 'react';
import { createRoot } from 'react-dom/client';
import FlexCarousel from './FlexCarousel.jsx';

const items = [
  { slug: 'sriranga', src: '/media/sriranga.jpg', alt: 'Sriranga Organics brand identity', title: 'Sriranga Organics', subtitle: 'Branding · Organic Foods' },
  { slug: 'rutam', src: '/media/hahah.jpg', alt: 'Rutam Naturals brand identity', title: 'Rutam Naturals', subtitle: 'Branding · Natural Products' },
  { slug: 'shin', src: '/media/shin.jpg', alt: 'SHIN memory layer product', title: 'SHIN', subtitle: 'AI · Memory Layer' },
  { slug: 'alphapro', src: '/media/alphapro-cover.png', alt: 'AlphaPro Fitness brand identity', title: 'AlphaPro', subtitle: 'Branding · Fitness' },
  { slug: 'emperorlegacy', src: '/media/emperorlegacy-cover.png', alt: 'Emperor Legacy brand and social design', title: 'Emperor Legacy', subtitle: 'Branding · Digital Marketing' },
  { slug: 'sanjivani', src: '/media/sanjivani-cover.png', alt: 'Project Sanjivani health initiative', title: 'Project Sanjīvani', subtitle: 'Product · Social Impact' }
];

function projectHref(item) {
  if (!item || !item.src) return null;
  const slug = item.slug || item.src.split('/').pop().replace(/\.[^.]+$/, '');
  return slug ? `/project.html?p=${slug}` : null;
}

function HomeCarousel() {
  const [compact, setCompact] = React.useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 720px)').matches
  );

  React.useEffect(() => {
    const query = window.matchMedia('(max-width: 720px)');
    const update = () => setCompact(query.matches);
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  return (
    <FlexCarousel
      items={items}
      preset="liquid"
      intro="none"
      fit={compact ? 'square' : 'natural'}
      cardHeight={compact ? 0.4 : 0.5}
      gap={compact ? 6 : 12}
      radius={compact ? 10 : undefined}
      squeeze={compact ? 0.08 : 0.2}
      lensWidth={compact ? 1.8 : undefined}
      lensHeight={compact ? 0.74 : undefined}
      bend={compact ? 0 : undefined}
      tilt={compact ? 0 : undefined}
      swirl={compact ? 0 : undefined}
      organicEdges={compact ? true : undefined}
      focusOnClick={false}
      onSelect={(index, item) => {
        const href = projectHref(item);
        if (href) window.location.href = href;
      }}
      captions={false}
      autoplay
      interval={3.2}
      style={{ width: '100%', height: '100%' }}
    />
  );
}

const el = document.getElementById('carousel-root');
if (el) {
  let mounted = false;
  const mount = () => {
    if (mounted) return;
    mounted = true;
    createRoot(el).render(<HomeCarousel />);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          io.disconnect();
          mount();
        }
      },
      { rootMargin: '100% 0px' }
    );
    io.observe(el);
  } else {
    mount();
  }
}
