import { ArrowUpRight, FolderCheck } from 'lucide-react';
import { educationContent } from '../data/portfolioData';

const Certifications = () => {
  const { certificates } = educationContent;
  const hasIndividualItems = certificates.items.length > 0;

  return (
    <section
      id="certificates"
      className="py-16 md:py-20 px-5 sm:px-8 lg:px-12 border-t"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--border)',
        color: 'var(--ink)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        <div
          className="rounded-[var(--radius-md)] border p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-start gap-4 max-w-2xl">
            <div
              className="w-11 h-11 rounded-[var(--radius-sm)] border flex items-center justify-center shrink-0"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg)',
                color: 'var(--accent)',
              }}
            >
              <FolderCheck className="w-5 h-5" aria-hidden="true" />
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] block mb-1.5" style={{ color: 'var(--accent)' }}>
                Certificates
              </span>
              <h3 className="font-display text-3xl tracking-tight mb-2">
                {certificates.archiveLabel}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {certificates.note}
              </p>
            </div>
          </div>

          <a
            href={certificates.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-center px-6 py-3.5 rounded-[var(--radius-sm)] text-xs font-mono uppercase tracking-wider shrink-0 transition-colors"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <span>Open Certificates Folder</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {hasIndividualItems && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {certificates.items.map((cert) => (
              <a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[var(--radius-md)] border p-5 block transition-colors"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <p className="font-medium text-base mb-1">{cert.title}</p>
                <p className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {cert.issuer} · {cert.date}
                </p>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
