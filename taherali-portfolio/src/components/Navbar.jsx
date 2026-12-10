import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { navigationLinks, personalInfo } from '../data/portfolioData';
import { BrandMonogram, ArrowUpRightIcon } from './Icons';
import { MagneticWrapper } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigationLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#C8FF2E] via-[#A3E635] to-[#8B5CF6]"
      />

      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-500 ${
          isScrolled
            ? 'py-3 px-4 sm:px-6'
            : 'py-5 px-4 sm:px-8'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 rounded-2xl ${
            isScrolled
              ? 'px-5 py-2.5 bg-[#08090B]/80 backdrop-blur-xl border border-white/[0.09] shadow-[0_18px_45px_rgba(0,0,0,0.65)]'
              : 'px-2 py-1 bg-transparent border border-transparent'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF2E] rounded-xl"
          >
            <BrandMonogram className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {personalInfo.brandName}
                <span className="text-[#C8FF2E]">.</span>
              </span>
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.2em] uppercase text-[#A1A1AA]">
                Software Eng.
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300 ${
                    isActive ? 'text-[#08090B]' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#C8FF2E] shadow-[0_0_20px_rgba(200,255,46,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <MagneticWrapper strength={0.22}>
                <a
                  href="#contact"
                  onClick={() => handleLinkClick('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171A20] border border-white/15 text-sm font-semibold text-white hover:border-[#C8FF2E]/60 hover:bg-[#C8FF2E] hover:text-[#08090B] transition-all duration-300 group"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrapper>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-10 h-10 rounded-xl bg-[#171A20]/90 border border-white/10 flex flex-col items-center justify-center gap-1.5 text-white hover:border-[#C8FF2E]/50 transition-colors cursor-pointer"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-white rounded-full block"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="w-5 h-0.5 bg-[#C8FF2E] rounded-full block"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-white rounded-full block"
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              className="lg:hidden mt-3 max-w-7xl mx-auto rounded-2xl bg-[#111318]/95 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
            >
              <div className="flex flex-col gap-1.5">
                {navigationLinks.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      onClick={() => handleLinkClick(link.id)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.04 }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#C8FF2E] text-[#08090B] font-semibold'
                          : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs opacity-60">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => handleLinkClick('contact')}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#C8FF2E] to-[#A3E635] text-[#08090B] font-semibold text-sm"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
