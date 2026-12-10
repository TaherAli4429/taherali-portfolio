import { Mail, FileDown } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './BrandIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';

const SocialDock = () => {
  const items = [
    { label: 'GitHub', href: socialLinks.github, icon: GitHubBrandIcon, external: true },
    { label: 'LinkedIn', href: socialLinks.linkedin, icon: LinkedInBrandIcon, external: true },
    { label: 'Email', href: socialLinks.email, icon: Mail, external: false },
    {
      label: 'Resume',
      href: personalInfo.resumeUrl,
      icon: FileDown,
      download: personalInfo.resumeFileName,
    },
  ];

  return (
    <aside
      aria-label="Quick social rail"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1 p-1.5 rounded-[var(--radius-md)] border"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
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
            className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center transition-colors"
            style={{ color: 'var(--ink-muted)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent)';
              e.currentTarget.style.color = 'var(--accent-ink)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--ink-muted)';
            }}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
          </a>
        );
      })}
    </aside>
  );
};

export default SocialDock;
