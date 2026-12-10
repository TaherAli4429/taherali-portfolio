import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navigationLinks, personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../animations/lenisSetup';
import Magnetic from '../animations/Magnetic';
import { EASE_EDITORIAL } from '../constants/motion';

const Navbar = () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (mobileOpen) {
        setHidden(false);
      } else if (y > 120 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const els = navigationLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (e, href, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id) setActiveId(id);
    scrollToSection(href);
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: progressScale }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left bg-[#8E6FCE] pointer-events-none"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? '-100%' : '0%', opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-18 md:h-20 flex items-center justify-between"
        >
          {/* Left: Brand "Taher." */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home', 'home')}
            className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap"
          >
            {personalInfo.brandName}
            <span className="text-[#8E6FCE]">.</span>
          </a>

          {/* Center: Desktop Links with sliding active indicator */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
            {navigationLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href, link.id)}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-sliding-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#8E6FCE]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right: Pill Button "Hire Me" + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
                  className="btn-wipe inline-flex items-center px-5 py-2.5 rounded-full bg-white text-[#0A0A0A] text-sm font-bold hover:bg-[#8E6FCE] hover:text-white transition-colors duration-300"
                >
                  Hire Me
                </a>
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

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="lg:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6"
            >
              <div className="flex flex-col gap-2">
                {navigationLinks.map((link, idx) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.id)}
                    className={`flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold transition-colors ${
                      activeId === link.id
                        ? 'bg-[#8E6FCE] text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
                  className="mt-2 py-3 px-5 rounded-full bg-white text-[#0A0A0A] font-bold text-center"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Navbar;
