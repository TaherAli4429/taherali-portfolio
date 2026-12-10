import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Mail } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './BrandIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { useLenis } from '../animations/useLenis';
import Magnetic from '../animations/Magnetic';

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
  const [localTime, setLocalTime] = useState(formatBengaluruTime);
  const { scrollTo } = useLenis();
  const wordmarkRef = useRef(null);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setLocalTime(formatBengaluruTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return undefined;

    const chars = el.querySelectorAll('[data-rise-char]');
    if (shouldReduce || !chars.length) {
      gsap.set(chars, { y: '0%', opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { y: '108%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.72,
          stagger: 0.025,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, wordmarkRef);

    return () => ctx.revert();
  }, [shouldReduce]);

  const lowerName = personalInfo.name.toLowerCase();

  return (
    <footer className="bg-[#0C0F17] text-white/80 pt-14 pb-24 lg:pb-12 px-5 sm:px-8 lg:px-12 border-t border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Row: Bengaluru Local Time + Role/Location + Back-to-Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 font-mono text-xs items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-white/55 uppercase tracking-widest mb-1.5">
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full bg-[#22D3EE] ${
                  shouldReduce ? '' : 'animate-pulse'
                }`}
              />
              <span>Local Time · Bengaluru (IST)</span>
            </span>
            <span className="block text-sm font-semibold text-white tabular-nums">
              {localTime}
            </span>
          </div>

          <div className="md:text-center space-y-1">
            <span className="block text-white font-semibold">{personalInfo.role}</span>
            <a
              href={socialLinks.email}
              className="link-sweep text-white/65 hover:text-[#22D3EE] transition-colors"
            >
              {personalInfo.email}
            </a>
          </div>

          <div className="flex md:justify-end">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo(0, { duration: 1.4 })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors group cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-[360deg]"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Giant Lowercase Wordmark Whose Letters Rise on Enter (fluidly sized for 360px -> 1920px) */}
        <div
          ref={wordmarkRef}
          className="py-8 sm:py-10 md:py-14 border-y border-white/10 overflow-hidden select-none text-center"
          aria-label={personalInfo.name}
        >
          <h2 className="font-display text-[clamp(1.72rem,7.8vw,7.4rem)] leading-[0.95] font-extrabold tracking-tighter lowercase text-white whitespace-nowrap">
            {lowerName.split('').map((c, idx) => (
              <span key={`${c}-${idx}`} className="inline-block overflow-hidden align-bottom">
                <span data-rise-char className="inline-block">
                  {c === ' ' ? '\u00A0' : c}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Bottom Row: Magnetic Socials + Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <Magnetic>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
              >
                <GitHubBrandIcon className="w-4 h-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
              >
                <LinkedInBrandIcon className="w-4 h-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={socialLinks.email}
                aria-label="Email"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <p className="text-white/55">
            © {new Date().getFullYear()} {personalInfo.name}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
