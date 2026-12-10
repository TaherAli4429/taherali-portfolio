import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Moon, Sun, Menu, X, ArrowUpRight } from 'lucide-react';
import { navigationLinks, personalInfo } from '../data/portfolioData';
import { useTheme } from '../hooks/useTheme';
import { scrollToSection } from '../hooks/useLenisScroll';
import { EASE_EDITORIAL } from '../constants/motion';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [hidden, setHidden] = useState(false);
  const [elevated, setElevated] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setElevated(currentY > 24);

      if (mobileOpen) {
        setHidden(false);
      } else if (currentY > 110 && currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 90) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const sections = navigationLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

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

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id) setActiveId(id);
    scrollToSection(href);
  };

  return (
    <>
      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: progressScale, backgroundColor: 'var(--accent)' }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none"
      />

      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: elevated ? 'var(--bg)' : 'transparent',
          borderBottom: elevated ? '1px solid var(--border)' : '1px solid transparent',
          transition: 'background-color 0.3s ease, border-color 0.3s ease',
        }}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-4"
        >
          {/* Left: Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero', '')}
            className="flex items-center gap-3 group shrink-0"
          >
            <span
              className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center font-mono text-xs font-semibold tracking-tight transition-colors"
              style={{
                backgroundColor: 'var(--ink)',
                color: 'var(--bg)',
              }}
            >
              {personalInfo.initials}
            </span>
            <span className="font-medium text-sm tracking-tight hidden sm:inline">
              {personalInfo.name}
            </span>
          </a>

          {/* Center: Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navigationLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className="relative py-1 text-sm font-medium transition-colors"
                  style={{
                    color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                  }}
                >
                  <span className="link-sweep">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right: Theme Toggle + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="h-9 px-3 rounded-[var(--radius-sm)] border flex items-center gap-2 font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>

            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-4 rounded-[var(--radius-sm)] text-xs font-mono uppercase tracking-wider transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden h-9 w-9 rounded-[var(--radius-sm)] border flex items-center justify-center cursor-pointer"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--ink)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-[80] flex flex-col justify-between p-6 sm:p-10 lg:hidden"
            style={{
              backgroundColor: 'var(--invert-bg)',
              color: 'var(--invert-ink)',
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--invert-border)' }}>
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                {personalInfo.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-[var(--radius-sm)] border flex items-center justify-center cursor-pointer"
                style={{ borderColor: 'var(--invert-border)' }}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 my-auto">
              {navigationLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.32, delay: idx * 0.05 }}
                  className="flex items-baseline justify-between py-2 border-b group"
                  style={{ borderColor: 'var(--invert-border)' }}
                >
                  <span className="font-display text-4xl sm:text-5xl tracking-tight">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                </motion.a>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[var(--radius-sm)] font-mono text-xs uppercase tracking-wider"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <span className="font-mono text-xs opacity-70">
                {personalInfo.email}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
