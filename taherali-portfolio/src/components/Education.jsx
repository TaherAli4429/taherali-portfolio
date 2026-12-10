import { GraduationCap, MapPin } from 'lucide-react';
import { educationContent } from '../data/portfolioData';
import { SplitLineReveal } from './MotionHelpers';

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t"
      style={{
        backgroundColor: 'var(--bg-alt)',
        borderColor: 'var(--border)',
        color: 'var(--ink)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
              {educationContent.index} / {educationContent.label}
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="display-section">
              <SplitLineReveal text={educationContent.headline} inView />
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationContent.degrees.map((edu, idx) => (
            <article
              key={edu.id}
              className="rounded-[var(--radius-md)] border p-6 sm:p-8 flex flex-col justify-between gap-6"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                    0{idx + 1} · {edu.duration}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-[var(--radius-sm)] border font-mono text-[11px] uppercase tracking-wider"
                    style={{
                      borderColor: edu.status === 'Pursuing' ? 'var(--accent)' : 'var(--border)',
                      color: edu.status === 'Pursuing' ? 'var(--accent)' : 'var(--ink-muted)',
                    }}
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl tracking-tight mb-3">
                  {edu.degree}
                </h3>
                <p className="text-base font-medium flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
                  <GraduationCap className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <span>{edu.institution}</span>
                </p>
              </div>

              <div
                className="pt-4 border-t flex items-center justify-between font-mono text-xs"
                style={{ borderColor: 'var(--border)', color: 'var(--ink-subtle)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{edu.location}</span>
                </span>
                <span>{edu.duration}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
