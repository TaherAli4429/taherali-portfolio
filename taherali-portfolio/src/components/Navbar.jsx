import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { Menu, X } from 'lucide-react';
import { navData, personalInfo, socialLinks } from '../data/portfolioData';
import { certificatesData } from '../data/portfolioData';
import { useScrollLock } from '../context/scrollLock';

const Navbar = () => {
  const lenis = useLenis();
  const shouldReduce = useReducedMotion();
  const { lock, unlock } = useScrollLock();
  const progressRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [toastVisible, setToastVisible] = useState(false);
  const [fallbackVisible, setFallbackVisible] = useState(false);

  const visibleLinks = useMemo(
    () =>
      navData.links.filter(
        (link) =>
          link.id !== 'certificates' ||
          (certificatesData.items && certificatesData.items.length > 0)
      ),
    []
  );

  // Stop Lenis while mobile menu or fallback modal is open
  useEffect(() => {
    if (isOpen) lock('mobile-menu');
    else unlock('mobile-menu');
    return () => unlock('mobile-menu');
  }, [isOpen, lock, unlock]);

  useEffect(() => {
    if (fallbackVisible) lock('hire-fallback');
    else unlock('hire-fallback');
    return () => unlock('hire-fallback');
  }, [fallbackVisible, lock, unlock]);

  const computeActiveSection = useCallback(
    (scrollY) => {
      setIsScrolled(scrollY > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current && maxScroll > 0) {
        const pct = Math.min(1, Math.max(0, scrollY / maxScroll));
        progressRef.current.style.transform = `scaleX(${pct})`;
      }

      const offset = 120;
      let current = 'home';
      for (const item of visibleLinks) {
        const target = document.getElementById(item.id);
        if (target && target.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveId(current);
    },
    [visibleLinks]
  );

  useLenis(
    (l) => {
      computeActiveSection(l.scroll);
    },
    [computeActiveSection]
  );

  useEffect(() => {
    const onScroll = () => computeActiveSection(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [computeActiveSection]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setFallbackVisible(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAnchorClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveId(id);
    unlock('mobile-menu');

    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHireMe = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(personalInfo.hireMeClipboardMessage);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3000);
      if (socialLinks.linkedin) {
        setTimeout(() => {
          window.open(socialLinks.linkedin, '_blank', 'noopener,noreferrer');
        }, 700);
      }
    } catch {
      setFallbackVisible(true);
    }
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[80] bg-accent origin-left pointer-events-none"
      />

      {/* Clipboard Toast (uses ink text on solid accent bg) */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
            role="status"
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[960] px-5 py-2.5 rounded-full bg-accent text-ink text-xs sm:text-sm font-bold shadow-[0_8px_30px_rgba(18,165,140,0.4)] pointer-events-none whitespace-nowrap max-w-[92vw] truncate"
          >
            {navData.toastCopied}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Manual Copy Fallback Modal */}
      <AnimatePresence>
        {fallbackVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFallbackVisible(false)}
            className="fixed inset-0 z-[950] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={navData.fallbackTitle}
          >
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduce ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-white/15 rounded-3xl p-7 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-white text-xl font-black mb-3">{navData.fallbackTitle}</h3>
              <p className="text-white/70 text-sm mb-5 font-medium">
                {navData.fallbackDescription}
              </p>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 font-mono text-sm text-white/90 leading-relaxed select-all">
                {personalInfo.hireMeClipboardMessage}
              </div>
              <div className="flex gap-3 flex-wrap">
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setFallbackVisible(false)}
                    className="flex-1 min-h-[44px] flex items-center justify-center px-5 py-3 rounded-full bg-accent text-ink font-bold hover:bg-accent-light transition-all"
                  >
                    {navData.fallbackActionLabel}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setFallbackVisible(false)}
                  className="min-h-[44px] px-5 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 border border-white/15 transition-all cursor-pointer"
                >
                  {navData.fallbackCloseLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navigation Header */}
      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 safe-pt ${
          isOpen
            ? 'bg-[#0A0A0A] py-3 border-b border-white/10'
            : isScrolled
            ? 'bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10 py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center gap-3">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, 'home')}
            className="min-h-[44px] inline-flex items-center text-white text-2xl font-black tracking-tight whitespace-nowrap"
          >
            {personalInfo.brandName}
            <span className="text-accent">{navData.brandDot}</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {visibleLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleAnchorClick(e, link.id)}
                  className={`min-h-[44px] inline-flex items-center text-sm font-medium relative group transition-colors duration-300 ${
                    isActive ? 'text-accent-light font-bold' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-2 left-0 h-0.5 bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleHireMe}
              className="hidden md:inline-flex min-h-[44px] items-center px-6 py-2 rounded-full bg-white/10 border border-white/25 text-white text-sm font-semibold hover:bg-accent hover:text-ink hover:border-accent transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              {navData.hireButtonLabel}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? navData.closeMenuLabel : navData.openMenuLabel}
              aria-expanded={isOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:border-accent cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Animated Mobile Menu (all links & Hire Me fit even on 640px short height) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl pt-20 pb-24 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col gap-1 my-auto">
              {visibleLinks.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleAnchorClick(e, link.id)}
                    initial={shouldReduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className={`min-h-[44px] flex items-center justify-between px-4 py-2 rounded-xl text-base font-bold border-b border-white/10 transition-colors ${
                      isActive ? 'bg-accent text-ink' : 'text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                  </motion.a>
                );
              })}
            </div>

            <div className="pt-4 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  setIsOpen(false);
                  handleHireMe(e);
                }}
                className="w-full min-h-[48px] px-6 py-3 rounded-full bg-accent text-ink font-black hover:bg-accent-light transition-colors text-center shadow-lg cursor-pointer"
              >
                {navData.hireButtonLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
