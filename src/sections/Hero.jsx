import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import WeddingNames from '../components/invitation/WeddingNames';

/**
 * Small "Scroll Down" cue pinned to the bottom of the screen while the visitor is at the
 * top of the page. It fades in after the names have arrived and fades away once they scroll.
 * Rendered into <body> because the page wrapper is transformed (camera push-in), which
 * would otherwise make position: fixed relative to the wrapper instead of the screen.
 */
function ScrollCue({ ready }) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goNext = () => {
    const next = document.getElementById('hero')?.nextElementSibling;
    // Stop just below the fixed top menu so the next heading isn't hidden under it
    const menu = document.querySelector('header')?.getBoundingClientRect().height || 60;
    const top = next
      ? next.getBoundingClientRect().top + window.scrollY - menu
      : window.scrollY + window.innerHeight * 0.85;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const show = ready && atTop;
  // Wait for the names' entrance only the first time; afterwards reappear promptly at the top
  const [entered, setEntered] = useState(false);

  return createPortal(
    <motion.button
      type="button"
      className="hero-scroll-cue"
      onClick={goNext}
      aria-label="Scroll down to see the invitation"
      tabIndex={show ? 0 : -1}
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: show ? 0.9 : 0.35, delay: show && !entered ? 4.4 : 0 }}
      onAnimationComplete={() => show && setEntered(true)}
      style={{ pointerEvents: show ? 'auto' : 'none' }}
    >
      <span className="hero-scroll-cue-label">Scroll Down</span>
      <svg className="hero-scroll-cue-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
        <path d="M6 7.5l6 6 6-6M6 12.5l6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.button>,
    document.body
  );
}

export default function Hero({ ready = true }) {
  return (
    <section className="hero-stage" id="hero">
      <WeddingNames ready={ready} />
      <ScrollCue ready={ready} />
    </section>
  );
}
