import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { footerData, personalInfo, socialLinks } from '../data/portfolioData';

const Footer = () => {
  const lenis = useLenis();
  const shouldReduce = useReducedMotion();
  const wordmarkRef = useRef(null);
  const wordmarkInView = useInView(wordmarkRef, { once: true, amount: 0.1 });

  const handleAnchor = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const letters = footerData.giantName.split('');

  return (
    <footer className="bg-[#111111] text-white/80 pt-16 pb-[max(7.5rem,calc(env(safe-area-inset-bottom)+5.5rem))] lg:pb-14 px-5 sm:px-8 md:px-12 lg:pl-24 w-full font-mono text-xs tracking-wider flex flex-col justify-between min-h-[46svh] border-t border-white/10">
      {/* Top Row */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 font-medium">
        <div className="flex flex-col gap-1.5 text-white/75">
          {footerData.taglines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="flex flex-col gap-2 md:items-center">
          <p className="text-white font-semibold">{footerData.credential}</p>
          <a
            href="#projects"
            onClick={(e) => handleAnchor(e, 'projects')}
            className="min-h-[44px] inline-flex items-center underline hover:text-accent-light transition-colors underline-offset-4"
          >
            {footerData.workLinkLabel}
          </a>
        </div>

        <div className="flex flex-col gap-1.5 md:items-end text-white/75">
          <p>{footerData.availabilityText}</p>
          <p className="text-accent-light">{new Date().getFullYear()}</p>
        </div>
      </div>

      {/* Giant Lowercase Wordmark (Letter-by-Letter Rise, fits 360px -> 1440px cleanly) */}
      <div
        ref={wordmarkRef}
        className="w-full flex justify-center items-center py-12 md:py-16 overflow-hidden"
      >
        <h2
          aria-label={personalInfo.name}
          className="text-[clamp(1.7rem,7.8vw,7.4rem)] leading-[1.02] font-sans font-extrabold tracking-tighter lowercase select-none text-white whitespace-nowrap text-center pb-1"
        >
          {letters.map((char, idx) => (
            <span key={`${char}-${idx}`} className="inline-block overflow-hidden align-bottom">
              <motion.span
                aria-hidden="true"
                initial={shouldReduce ? false : { y: '108%', opacity: 0 }}
                animate={
                  shouldReduce || wordmarkInView
                    ? { y: '0%', opacity: 1 }
                    : { y: '108%', opacity: 0 }
                }
                transition={{
                  duration: 0.55,
                  delay: shouldReduce ? 0 : idx * 0.024,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-end font-medium">
        <div className="flex flex-col gap-2">
          <a
            href="#contact"
            onClick={(e) => handleAnchor(e, 'contact')}
            className="min-h-[44px] inline-flex items-center underline hover:text-accent-light transition-colors underline-offset-4 font-bold text-sm text-white w-fit"
          >
            {footerData.contactLabel}
          </a>

          <a
            href={`mailto:${personalInfo.emails.primary}`}
            className="min-h-[44px] inline-flex items-center underline hover:text-accent-light transition-colors underline-offset-4 lowercase w-fit"
          >
            {personalInfo.emails.primary}
          </a>

          <div className="flex items-center gap-2 pt-1">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-accent-light hover:border-accent transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-accent-light hover:border-accent transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            )}

            {socialLinks.whatsapp && (
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-accent-light hover:border-accent transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col md:items-center">
          <p className="text-white/60 text-xs text-left md:text-center">{footerData.copyright}</p>
        </div>

        <div className="flex flex-col md:items-end">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center underline hover:text-accent-light transition-colors underline-offset-4 font-bold text-white"
          >
            {footerData.githubExploreLabel}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
