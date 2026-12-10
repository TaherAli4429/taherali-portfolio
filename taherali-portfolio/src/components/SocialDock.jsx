import { motion, useReducedMotion } from 'framer-motion';
import { Mail, FileDown, MessageCircle } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon, InstagramBrandIcon } from './BrandIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../constants/motion';

const SocialDock = () => {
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
    <motion.aside
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.55, ease: EASE_EDITORIAL }}
      aria-label="Social links dock"
      className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4 px-3 py-4 rounded-full bg-[#0A0A0A]/75 backdrop-blur-md border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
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
            className="text-white/65 hover:text-[#8E6FCE] hover:scale-125 transition-all duration-200 p-1"
          >
            <Icon className="w-4 h-4" />
          </a>
        );
      })}
    </motion.aside>
  );
};

export default SocialDock;
