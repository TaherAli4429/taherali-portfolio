import { motion, useReducedMotion } from 'framer-motion';
import { Mail, FileDown, MessageCircle } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon, InstagramBrandIcon } from './BrandIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../constants/motion';

const SocialDock = ({ ready = true }) => {
  const shouldReduce = useReducedMotion();

  const items = [
    { label: 'GitHub', href: socialLinks.github, icon: GitHubBrandIcon, external: true },
    { label: 'LinkedIn', href: socialLinks.linkedin, icon: LinkedInBrandIcon, external: true },
    ...(socialLinks.instagram
      ? [{ label: 'Instagram', href: socialLinks.instagram, icon: InstagramBrandIcon, external: true }]
      : []),
    ...(socialLinks.whatsapp
      ? [{ label: 'WhatsApp', href: socialLinks.whatsapp, icon: MessageCircle, external: true }]
      : []),
    { label: 'Email', href: socialLinks.email, icon: Mail, external: false },
    {
      label: 'Resume',
      href: personalInfo.resumeUrl,
      icon: FileDown,
      download: personalInfo.resumeFileName,
    },
  ];

  return (
    <>
      {/* Desktop Left Vertical Pill Dock */}
      <motion.aside
        initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: -34 }}
        animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -34 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE_EDITORIAL }}
        aria-label="Desktop social links"
        className="hidden lg:flex flex-col gap-5 fixed left-5 top-1/2 -translate-y-1/2 z-40 bg-[#0C0F17]/80 backdrop-blur-md border border-white/15 p-3.5 rounded-full shadow-[0_10px_30px_rgba(31,91,255,0.2)] items-center"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              download={item.download}
              aria-label={item.label}
              title={item.label}
              className="text-white/65 hover:text-[#22D3EE] transition-all duration-300 hover:scale-125 p-1"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </motion.aside>

      {/* Mobile Floating Bottom Dock */}
      <div
        aria-label="Mobile social links"
        className="flex lg:hidden flex-row justify-around items-center gap-4 fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[#0C0F17]/90 backdrop-blur-lg border border-white/15 px-6 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.55)] w-[86%] max-w-[310px]"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              download={item.download}
              aria-label={item.label}
              className="text-white/75 hover:text-[#22D3EE] active:scale-95 transition-all p-1"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </div>
    </>
  );
};

export default SocialDock;
