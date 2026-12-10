import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check, Menu, X } from 'lucide-react';
import { navigationLinks, personalInfo, socialLinks } from '../data/portfolioData';
import { useLenis } from '../animations/useLenis';
import Magnetic from '../animations/Magnetic';
import { EASE_EDITORIAL } from '../constants/motion';

const Navbar = ({ ready = true }) => {
  const { scrollTo, stop, start, subscribe } = useLenis();
  const shouldReduce = useReducedMotion();

  const progressBarRef = useRef(null);
  const lastScrollRef = useRef(0);

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [fallbackModal, setFallbackModal] = useState(false);

  // Stop/start Lenis safely with named lock keys when menu or modal opens
  useEffect(() => {
    if (mobileOpen) {
      stop('nav-menu');
    } else {
      start('nav-menu');
    }
    return () => start('nav-menu');
  }, [mobileOpen, stop, start]);

  useEffect(() => {
    if (fallbackModal) {
      stop('hire-modal');
    } else {
      start('hire-modal');
    }
    return () => start('hire-modal');
  }, [fallbackModal, stop, start]);

  // Lenis-driven top progress bar + hide/show navbar by scroll direction
  useEffect(() => {
    const unsub = subscribe(({ progress, scroll }) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      setScrolled(scroll > 40);

      if (mobileOpen || fallbackModal) {
        setHidden(false);
      } else if (scroll > 120 && scroll > lastScrollRef.current + 5) {
        setHidden(true);
      } else if (scroll < lastScrollRef.current - 5 || scroll <= 80) {
        setHidden(false);
      }
      lastScrollRef.current = scroll;
    });

    const onNativeScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBarRef.current && maxScroll > 0) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;
      }
    };

    window.addEventListener('scroll', onNativeScroll, { passive: true });
    return () => {
      unsub();
      window.removeEventListener('scroll', onNativeScroll);
    };
  }, [subscribe, mobileOpen, fallbackModal]);

  // Deterministic active-section calculation compatible with sticky Hero + pinned Projects
  useEffect(() => {
    const computeActive = (scrollY) => {
      if (scrollY < window.innerHeight * 0.55) {
        setActiveId('home');
        return;
      }
      const threshold = window.innerHeight * 0.4;
      let current = 'home';
      for (const link of navigationLinks.slice(1)) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    computeActive(window.scrollY);
    const unsub = subscribe(({ scroll }) => computeActive(scroll));
    const onNative = () => computeActive(window.scrollY);
    window.addEventListener('scroll', onNative, { passive: true });
    return () => {
      unsub();
      window.removeEventListener('scroll', onNative);
    };
  }, [subscribe]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setFallbackModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e, href, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id) setActiveId(id);
    start('nav-menu');
    scrollTo(href, { offset: 0, duration: 1.4 });
  };

  // Preserved reference Hire Me clipboard + toast + LinkedIn / fallback flow
  const handleHireMe = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(personalInfo.hireMeClipboardMessage);
      setToastOpen(true);
      setTimeout(() => setToastOpen(false), 3000);
      setTimeout(() => {
        window.open(socialLinks.linkedin, '_blank', 'noopener,noreferrer');
      }, 700);
    } catch {
      setFallbackModal(true);
    }
  };

  return (
    <>
      {/* Lenis-driven Top Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[80] origin-left bg-[#22D3EE] pointer-events-none"
      />

      {/* Clipboard Toast */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            role="status"
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[960] px-5 py-2.5 rounded-full bg-[#1F5BFF] text-white font-mono text-xs font-bold shadow-[0_12px_32px_rgba(31,91,255,0.45)] flex items-center gap-2 whitespace-nowrap"
          >
            <Check className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span>Message copied! Opening LinkedIn…</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clipboard Blocked Fallback Modal */}
      <AnimatePresence>
        {fallbackModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFallbackModal(false)}
            className="fixed inset-0 z-[950] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Copy message for LinkedIn"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0C0F17] border border-white/15 rounded-[20px] p-7 max-w-md w-full text-white"
            >
              <h3 className="font-display text-xl font-bold mb-2">Connect on LinkedIn</h3>
              <p className="text-sm text-white/65 mb-4">
                Copy the intro note below and paste it directly in your LinkedIn message:
              </p>
              <div className="bg-[#06080D] border border-white/10 rounded-[12px] p-4 mb-6 font-mono text-xs text-white/85 leading-relaxed select-all">
                {personalInfo.hireMeClipboardMessage}
              </div>
              <div className="flex gap-3">
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setFallbackModal(false)}
                  className="flex-1 text-center px-5 py-3 rounded-full bg-[#1F5BFF] text-white text-xs font-bold hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors"
                >
                  Open LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => setFallbackModal(false)}
                  className="px-5 py-3 rounded-full border border-white/20 text-xs font-bold text-white/80 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Navbar */}
      <motion.header
        initial={shouldReduce ? { opacity: 1 } : { y: -76, opacity: 0 }}
        animate={ready ? { y: hidden ? '-100%' : '0%', opacity: 1 } : { y: -76, opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#06080D]/80 backdrop-blur-xl border-b border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4"
        >
          {/* Left: Brand "Taher." */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home', 'home')}
            className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap"
          >
            {personalInfo.brandName}
            <span className="text-[#22D3EE]">.</span>
          </a>

          {/* Center: Sliding Pill Links */}
          <div className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
            {navigationLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive ? 'text-[#06080D] font-bold' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#22D3EE]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right: "Hire Me" Pill + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Magnetic>
                <button
                  type="button"
                  onClick={handleHireMe}
                  className="px-6 py-2.5 rounded-full bg-white/10 border border-white/25 text-white text-xs font-bold hover:bg-[#22D3EE] hover:text-[#06080D] hover:border-[#22D3EE] transition-all duration-300 backdrop-blur-md cursor-pointer"
                >
                  Hire Me
                </button>
              </Magnetic>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Full-Screen Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-[#06080D]/95 backdrop-blur-2xl border-t border-white/10 px-6 py-8 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex flex-col gap-2">
                {navigationLinks.map((link, idx) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.id)}
                    className={`flex items-center justify-between py-3 px-4 rounded-[12px] text-lg font-bold transition-colors ${
                      activeId === link.id
                        ? 'bg-[#1F5BFF] text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                  </a>
                ))}
              </div>

              <div className="pt-6 space-y-3">
                <button
                  type="button"
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleHireMe(e);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#22D3EE] text-[#06080D] font-bold text-sm cursor-pointer"
                >
                  Hire Me
                </button>
                <p className="text-center font-mono text-xs text-white/50">
                  {personalInfo.email}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Navbar;
