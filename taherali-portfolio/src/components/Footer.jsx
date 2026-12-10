import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { navigationLinks, personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../animations/lenisSetup';

gsap.registerPlugin(ScrollTrigger);

const formatBengaluruTime = () => {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: personalInfo.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
};

const Footer = () => {
  const [bengaluruTime, setBengaluruTime] = useState(formatBengaluruTime);
  const nameRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setBengaluruTime(formatBengaluruTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const container = nameRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chars = container.querySelectorAll('[data-footer-char]');
    if (prefersReduced || !chars.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.7,
          stagger: 0.028,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, nameRef);

    return () => ctx.revert();
  }, []);

  const chars = personalInfo.name.toUpperCase().split('');

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10 pt-14 pb-10 px-5 sm:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Metadata Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12">
          <div className="font-mono text-xs space-y-1">
            <span className="block uppercase tracking-widest text-white/50">
              Bengaluru, India (IST)
            </span>
            <span className="block text-sm font-semibold tabular-nums text-white">
              {bengaluruTime}
            </span>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-white/65">
            {navigationLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="link-sweep hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('#home')}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full border border-white/20 font-mono text-xs uppercase tracking-wider hover:border-[#8E6FCE] hover:text-[#DFD2FF] transition-colors group cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-[360deg]"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Oversized Name with Letters Rising on Enter */}
        <div
          ref={nameRef}
          className="py-6 border-y border-white/10 overflow-hidden select-none text-center"
          aria-label={personalInfo.name}
        >
          <p className="font-display text-[9.5vw] sm:text-[8.5vw] font-extrabold leading-[0.9] tracking-tighter uppercase whitespace-nowrap">
            {chars.map((c, idx) => (
              <span key={`${c}-${idx}`} className="inline-block overflow-hidden align-bottom">
                <span data-footer-char className="inline-block">
                  {c === ' ' ? '\u00A0' : c}
                </span>
              </span>
            ))}
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-white/50">
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span>Flutter · Dart · Java · Spring Boot · MySQL</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
