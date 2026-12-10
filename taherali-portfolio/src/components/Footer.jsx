import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { navigationLinks, personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useLenisScroll';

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

  useEffect(() => {
    const timer = setInterval(() => {
      setBengaluruTime(formatBengaluruTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer
      className="pt-12 pb-10 px-5 sm:px-8 lg:px-12 border-t overflow-hidden"
      style={{
        backgroundColor: 'var(--invert-bg)',
        borderColor: 'var(--invert-border)',
        color: 'var(--invert-ink)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Metadata Row: Local Time + Links + Back to Top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12">
          <div className="font-mono text-xs space-y-1">
            <span className="block uppercase tracking-widest" style={{ color: 'var(--invert-muted)' }}>
              Bengaluru, India (IST)
            </span>
            <span className="block text-sm font-medium tabular-nums">{bengaluruTime}</span>
          </div>

          <div className="flex flex-wrap gap-5 text-sm">
            {navigationLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="link-sweep"
                style={{ color: 'var(--invert-muted)' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('#hero')}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-[var(--radius-sm)] border font-mono text-xs uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-80"
            style={{ borderColor: 'var(--invert-border)' }}
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Oversized Editorial Name */}
        <div
          className="py-6 border-y overflow-hidden select-none"
          style={{ borderColor: 'var(--invert-border)' }}
        >
          <p className="font-display text-[12vw] lg:text-[9.5vw] leading-[0.88] tracking-[-0.04em] uppercase whitespace-nowrap text-center">
            {personalInfo.name}
          </p>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs"
          style={{ color: 'var(--invert-muted)' }}
        >
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span>Flutter · Java · Spring Boot · MySQL</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
