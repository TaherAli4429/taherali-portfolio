import { useState } from 'react';
import { Code2, Database, Smartphone, Wrench } from 'lucide-react';
import { skillsContent } from '../data/portfolioData';
import { SplitLineReveal } from './MotionHelpers';

const TechLogoMark = ({ id }) => {
  switch (id) {
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357L14.314 0zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 011.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105h10.498z" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639" />
        </svg>
      );
    case 'springboot':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M21.9 12c0-1.6-.4-3.1-1.1-4.5l-1.9 1.2c.5 1 .8 2.1.8 3.3 0 4.2-3.4 7.7-7.7 7.7-1.2 0-2.3-.3-3.3-.8L7.5 20.8c1.4.7 2.9 1.1 4.5 1.1 5.5 0 9.9-4.4 9.9-9.9zM12 2.1C6.5 2.1 2.1 6.5 2.1 12c0 1.6.4 3.1 1.1 4.5l1.9-1.2c-.5-1-.8-2.1-.8-3.3 0-4.2 3.4-7.7 7.7-7.7 1.2 0 2.3.3 3.3.8l1.2-1.9C15.1 2.5 13.6 2.1 12 2.1zm1 4.4h-2v6h2v-6z" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.047 1.047 0 110 2.094 1.047 1.047 0 010-2.094z" />
          <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826H20.1S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.047 1.047 0 110-2.094 1.047 1.047 0 010 2.094z" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case 'mysql':
      return <Database className="w-4 h-4" aria-hidden="true" />;
    default:
      return <Code2 className="w-4 h-4" aria-hidden="true" />;
  }
};

const GROUP_ICONS = {
  mobile: Smartphone,
  backend: Database,
  languages: Code2,
  tools: Wrench,
};

const TechnicalSkills = () => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const marqueeLoop = [...skillsContent.marqueeItems, ...skillsContent.marqueeItems];

  return (
    <section
      id="skills"
      className="py-24 md:py-32 border-t overflow-hidden"
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--border)',
        color: 'var(--ink)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Live Hover Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-4" style={{ color: 'var(--accent)' }}>
              {skillsContent.index} / {skillsContent.label}
            </span>
            <h2 className="display-section">
              <SplitLineReveal text={skillsContent.headline} inView />
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {skillsContent.intro}
            </p>
            <div
              className="px-4 py-2.5 rounded-[var(--radius-sm)] border font-mono text-xs min-h-[40px] flex items-center justify-between"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <span style={{ color: hoveredItem ? 'var(--accent)' : 'var(--ink-subtle)' }}>
                {hoveredItem ? hoveredItem.name : 'Hover a capability below'}
              </span>
              <span style={{ color: 'var(--ink-muted)' }}>
                {hoveredItem ? hoveredItem.note : 'Resume-verified stack'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dual-Track Animated Marquee Strip */}
      <div
        className="marquee-group border-y py-5 mb-16 overflow-hidden select-none"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <div className="marquee-track flex items-center gap-4">
          {marqueeLoop.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-[var(--radius-sm)] border shrink-0 font-mono text-xs uppercase tracking-wider transition-colors"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg)',
                color: 'var(--ink)',
              }}
            >
              <span style={{ color: 'var(--accent)' }}>
                <TechLogoMark id={item.id} />
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grouped 4-Column Capability Matrix */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillsContent.groups.map((group) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <div
                key={group.id}
                className="rounded-[var(--radius-md)] border p-6 flex flex-col justify-between transition-colors"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <div>
                  <div
                    className="flex items-center justify-between pb-4 mb-5 border-b"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
                    <Icon className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  </div>

                  <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--ink-muted)' }}>
                    {group.summary}
                  </p>

                  <ul className="space-y-2">
                    {group.items.map((skill) => {
                      const isHovered = hoveredItem?.name === skill.name;
                      return (
                        <li key={skill.name}>
                          <button
                            type="button"
                            onMouseEnter={() => setHoveredItem(skill)}
                            onFocus={() => setHoveredItem(skill)}
                            onMouseLeave={() => setHoveredItem(null)}
                            className="w-full text-left px-3 py-2 rounded-[var(--radius-sm)] border text-sm font-medium transition-all flex items-center justify-between gap-2 cursor-default"
                            style={{
                              borderColor: isHovered ? 'var(--accent)' : 'var(--border)',
                              backgroundColor: isHovered ? 'var(--accent-soft)' : 'var(--bg)',
                              color: isHovered ? 'var(--accent)' : 'var(--ink)',
                            }}
                          >
                            <span>{skill.name}</span>
                            <span className="font-mono text-[10px] opacity-60">→</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
