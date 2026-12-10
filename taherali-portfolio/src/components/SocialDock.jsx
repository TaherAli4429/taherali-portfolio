import { motion } from 'framer-motion';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon } from './Icons';

const SocialDock = () => {
  const dockItems = [
    {
      label: 'GitHub',
      href: socialLinks.github,
      icon: <GitHubIcon className="w-4 h-4" />,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: socialLinks.linkedin,
      icon: <LinkedInIcon className="w-4 h-4" />,
      external: true,
    },
    {
      label: 'Email',
      href: socialLinks.email,
      icon: <MailIcon className="w-4 h-4" />,
      external: false,
    },
    {
      label: 'Resume',
      href: personalInfo.resumeUrl,
      icon: <DownloadIcon className="w-4 h-4" />,
      download: personalInfo.resumeFileName,
    },
  ];

  return (
    <>
      {/* Desktop Rail (only visible on wide screens so it never overlaps content) */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        aria-label="Quick social links"
        className="hidden 2xl:flex flex-col items-center gap-4 fixed left-6 top-1/2 -translate-y-1/2 z-40 px-2.5 py-4 rounded-full bg-[#111318]/80 backdrop-blur-xl border border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
      >
        {dockItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            download={item.download}
            aria-label={item.label}
            title={item.label}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#A1A1AA] hover:text-[#08090B] hover:bg-[#C8FF2E] transition-all duration-300 hover:scale-110"
          >
            {item.icon}
          </a>
        ))}
        <div className="w-px h-6 bg-white/15" />
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#A1A1AA] [writing-mode:vertical-rl] rotate-180 py-1">
          Bengaluru
        </span>
      </motion.aside>

      {/* Mobile Floating Dock */}
      <div
        aria-label="Mobile quick actions"
        className="flex lg:hidden items-center justify-around gap-2 fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#111318]/90 backdrop-blur-xl border border-white/[0.12] px-5 py-2.5 rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.75)] w-[88%] max-w-[300px]"
      >
        {dockItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            download={item.download}
            aria-label={item.label}
            className="p-2 rounded-full text-[#A1A1AA] hover:text-[#C8FF2E] active:scale-95 transition-all"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </>
  );
};

export default SocialDock;
