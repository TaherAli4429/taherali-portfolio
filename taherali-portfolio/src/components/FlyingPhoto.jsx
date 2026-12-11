import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import taherCutout from '../assets/taher-cutout.webp';
import { personalInfo } from '../data/portfolioData';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (t) => t * t * (3 - 2 * t);

function setOpacity(el, value) {
  if (el) el.style.opacity = value;
}

function getVisibleHeroEl() {
  const desktop = document.querySelector('[data-fly="hero-desktop"]');
  if (desktop && desktop.getClientRects().length > 0) {
    const r = desktop.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return desktop;
  }
  const mobile = document.querySelector('[data-fly="hero-mobile"]');
  if (mobile && mobile.getClientRects().length > 0) {
    const r = mobile.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return mobile;
  }
  return null;
}

/**
 * Single fixed-position travelling portrait scrubbed synchronously with Lenis/native scroll.
 * Interpolates position & dimensions between the active Hero portrait and the non-rotated
 * About ID card target slot, ensuring only one portrait copy renders at any scroll position.
 */
const FlyingPhoto = ({ ready, landed, onLandChange }) => {
  const shouldReduce = useReducedMotion();
  const flyWrapRef = useRef(null);
  const flyGlowRef = useRef(null);
  const metricsRef = useRef(null);
  const landedRef = useRef(landed);

  useEffect(() => {
    landedRef.current = landed;
  }, [landed]);

  const measure = useCallback(() => {
    if (shouldReduce) {
      metricsRef.current = null;
      return;
    }

    const heroEl = getVisibleHeroEl();
    const targetEl = document.querySelector('[data-fly="about-target"]');
    if (!heroEl || !targetEl) {
      metricsRef.current = null;
      return;
    }

    const scrollX = window.scrollX || window.pageXOffset || 0;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    const hr = heroEl.getBoundingClientRect();
    const tr = targetEl.getBoundingClientRect();

    if (hr.width === 0 || hr.height === 0 || tr.width === 0 || tr.height === 0) {
      metricsRef.current = null;
      return;
    }

    const heroDoc = {
      left: hr.left + scrollX,
      top: hr.top + scrollY,
      width: hr.width,
      height: hr.height,
    };
    const targetDoc = {
      left: tr.left + scrollX,
      top: tr.top + scrollY,
      width: tr.width,
      height: tr.height,
    };

    const startScroll = 4;
    const cardMidDocY = targetDoc.top + targetDoc.height * 0.5;
    const cardEndScroll = Math.max(startScroll + 160, cardMidDocY - window.innerHeight * 0.46);
    const aboutEl = document.getElementById('about');
    const aboutLandScroll = aboutEl
      ? Math.max(startScroll + 160, aboutEl.getBoundingClientRect().top + scrollY - 96)
      : cardEndScroll;
    const endScroll = Math.min(cardEndScroll, aboutLandScroll);

    metricsRef.current = { heroDoc, targetDoc, startScroll, endScroll };
  }, [shouldReduce]);

  const applyFrame = useCallback(
    (rawScrollY) => {
      const heroDesktopEl = document.querySelector('[data-fly="hero-desktop"]');
      const heroMobileEl = document.querySelector('[data-fly="hero-mobile"]');
      const aboutImgEl = document.querySelector('[data-fly="about-img"]');
      const cardBgEl = document.querySelector('[data-fly="about-card-bg"]');
      const flyWrap = flyWrapRef.current;
      const flyGlow = flyGlowRef.current;

      if (shouldReduce) {
        setOpacity(heroDesktopEl, '1');
        setOpacity(heroMobileEl, '1');
        setOpacity(aboutImgEl, '1');
        setOpacity(cardBgEl, '1');
        setOpacity(flyWrap, '0');
        if (!landedRef.current) {
          landedRef.current = true;
          onLandChange(true);
        }
        return;
      }

      if (!metricsRef.current) {
        measure();
      }
      const m = metricsRef.current;
      if (!m || !flyWrap) return;

      const scrollX = window.scrollX || window.pageXOffset || 0;
      const scrollY = typeof rawScrollY === 'number' ? rawScrollY : window.scrollY || 0;

      const linearP = clamp01((scrollY - m.startScroll) / (m.endScroll - m.startScroll));
      const p = smoothstep(linearP);

      const isPreFlight = linearP <= 0.002;
      const isLanded = linearP >= 0.996;

      const showHero = isPreFlight && (ready || scrollY <= m.startScroll);
      const showAboutImg = isLanded;
      const showFly = !isPreFlight && !isLanded;

      setOpacity(heroDesktopEl, showHero ? '1' : '0');
      setOpacity(heroMobileEl, showHero ? '1' : '0');
      setOpacity(aboutImgEl, showAboutImg ? '1' : '0');

      const bgAlpha = isLanded ? 1 : clamp01(0.18 + p * 0.82);
      setOpacity(cardBgEl, String(bgAlpha));

      if (showFly) {
        const startX = m.heroDoc.left - scrollX;
        const startY = m.heroDoc.top - scrollY;
        const endX = m.targetDoc.left - scrollX;
        const endY = m.targetDoc.top - scrollY;

        const w = m.heroDoc.width + (m.targetDoc.width - m.heroDoc.width) * p;
        const h = m.heroDoc.height + (m.targetDoc.height - m.heroDoc.height) * p;

        const arcWave = Math.sin(p * Math.PI);
        const x = startX + (endX - startX) * p;
        const y = startY + (endY - startY) * p - arcWave * 18;
        const tilt = -5.5 * arcWave;

        flyWrap.style.width = `${w}px`;
        flyWrap.style.height = `${h}px`;
        flyWrap.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
        flyWrap.style.opacity = '1';
        setOpacity(flyGlow, String(arcWave * 0.85));
      } else {
        flyWrap.style.opacity = '0';
        setOpacity(flyGlow, '0');
      }

      if (isLanded !== landedRef.current) {
        landedRef.current = isLanded;
        onLandChange(isLanded);
      }
    },
    [shouldReduce, ready, measure, onLandChange]
  );

  useLayoutEffect(() => {
    measure();
    applyFrame(window.scrollY);
  }, [measure, applyFrame, ready]);

  useLenis(
    (lenis) => {
      applyFrame(lenis.scroll);
    },
    [applyFrame]
  );

  useEffect(() => {
    const onNativeScroll = () => applyFrame(window.scrollY);
    const onResize = () => {
      measure();
      applyFrame(window.scrollY);
    };

    window.addEventListener('scroll', onNativeScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const heroDesktopEl = document.querySelector('[data-fly="hero-desktop"]');
    const heroMobileEl = document.querySelector('[data-fly="hero-mobile"]');
    const targetEl = document.querySelector('[data-fly="about-target"]');

    heroDesktopEl?.addEventListener('load', onResize);
    heroMobileEl?.addEventListener('load', onResize);

    const ro = new ResizeObserver(onResize);
    if (document.body) ro.observe(document.body);
    if (heroDesktopEl) ro.observe(heroDesktopEl);
    if (heroMobileEl) ro.observe(heroMobileEl);
    if (targetEl) ro.observe(targetEl);

    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) onResize();
    });

    return () => {
      active = false;
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('resize', onResize);
      heroDesktopEl?.removeEventListener('load', onResize);
      heroMobileEl?.removeEventListener('load', onResize);
      ro.disconnect();
    };
  }, [measure, applyFrame]);

  if (shouldReduce) return null;

  return (
    <div
      ref={flyWrapRef}
      data-fly="traveller"
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[35] will-change-transform"
      style={{ opacity: 0, transformOrigin: '50% 50%' }}
    >
      <div
        ref={flyGlowRef}
        className="pointer-events-none absolute -inset-6 rounded-full"
        style={{
          opacity: 0,
          background:
            'radial-gradient(circle, rgba(18, 165, 140, 0.34) 0%, rgba(126, 231, 211, 0.14) 45%, transparent 72%)',
        }}
      />
      <img
        src={taherCutout}
        alt={personalInfo.portraitAlt}
        className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_24px_50px_rgba(4,17,15,0.65)]"
      />
    </div>
  );
};

export default FlyingPhoto;
