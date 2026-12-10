import { navigationLinks, personalInfo, socialLinks } from '../data/portfolioData';
import { BrandMonogram, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#111318] border-t border-white/[0.08] pt-16 pb-24 lg:pb-12 px-5 sm:px-8 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-14 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandMonogram className="w-9 h-9" />
              <div>
                <p className="font-display font-bold text-white text-lg">
                  {personalInfo.name}
                </p>
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  {personalInfo.location}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              Software Engineer specializing in cross-platform Flutter applications, REST API integration, and Java/Spring Boot backend fundamentals.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8FF2E] mb-1">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-y-2 gap-x-6 text-sm text-[#A1A1AA]">
              {navigationLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="hover:text-white transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
              Connect & Resume
            </span>
            <div className="flex items-center gap-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-[#171A20] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#C8FF2E] hover:border-[#C8FF2E]/50 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-[#171A20] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#C4B5FD] hover:border-[#8B5CF6]/50 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={socialLinks.email}
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-[#171A20] border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#C8FF2E] hover:border-[#C8FF2E]/50 transition-colors"
              >
                <MailIcon className="w-4 h-4" />
              </a>
            </div>
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-white hover:border-[#C8FF2E]/50 hover:text-[#C8FF2E] transition-colors"
            >
              <DownloadIcon className="w-3.5 h-3.5" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Display Brand Signature */}
        <div className="py-10 md:py-14 overflow-hidden select-none text-center">
          <p className="font-display text-[10.5vw] md:text-[8.5vw] font-bold tracking-[-0.04em] leading-none text-white/[0.06] uppercase whitespace-nowrap">
            TAHERALI THARADARA
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/[0.06] text-xs font-mono text-[#A1A1AA]">
          <p>© {year} Taherali Tharadara. Built with React, Vite & Framer Motion.</p>
          <a
            href="#home"
            className="hover:text-[#C8FF2E] transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
