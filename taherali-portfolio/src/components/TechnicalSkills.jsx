import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Smartphone, Wrench } from 'lucide-react';
import { skillsContent } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Marquee from '../animations/Marquee';
import { EASE_EDITORIAL } from '../constants/motion';

const TechIcon = ({ id }) => {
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
          <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 011.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784z" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0z" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" />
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

const TiltSkillCard = ({ group, index }) => {
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = GROUP_ICONS[group.id] || Code2;

  const onMove = (e) => {
    if (shouldReduce) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 8 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_EDITORIAL }}
      className="[perspective:900px]"
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="h-full rounded-[var(--radius-md)] bg-[#121216] border border-white/10 p-6 hover:border-[#8E6FCE]/60 transition-colors"
      >
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
          <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
          <Icon className="w-5 h-5 text-[#8E6FCE]" aria-hidden="true" />
        </div>

        <div className="flex flex-wrap gap-2.5">
          {group.skills.map((skill, sIdx) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.05 + sIdx * 0.04 }}
              className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-xs text-white/90 hover:bg-[#8E6FCE]/20 hover:border-[#8E6FCE]/50 transition-colors"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const TechnicalSkills = () => {
  return (
    <section
      id="skills"
      className="relative bg-[#0A0A0A] text-white py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-14">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#8E6FCE] mb-4">
          {skillsContent.badge}
        </span>
        <h2 className="type-section text-white">
          <SplitText text={skillsContent.headline} mode="words" />
        </h2>
      </div>

      {/* Two Opposite-Direction Infinite Marquee Rows (pause on hover & off-screen) */}
      <div className="space-y-4 mb-16 border-y border-white/10 py-6 bg-[#121216]/50">
        <Marquee
          items={skillsContent.marqueeRowA}
          direction="left"
          renderItem={(item) => (
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#0A0A0A] border border-white/10 font-mono text-xs uppercase tracking-wider text-white">
              <span className="text-[#8E6FCE]">
                <TechIcon id={item.id} />
              </span>
              <span>{item.label}</span>
            </div>
          )}
        />

        <Marquee
          items={skillsContent.marqueeRowB}
          direction="right"
          renderItem={(item) => (
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#191622] border border-[#8E6FCE]/30 font-mono text-xs uppercase tracking-wider text-white">
              <span className="text-[#DFD2FF]">
                <TechIcon id={item.id} />
              </span>
              <span>{item.label}</span>
            </div>
          )}
        />
      </div>

      {/* Grouped 3D-Tilt Skill Cards (No percentage bars) */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillsContent.groups.map((group, idx) => (
            <TiltSkillCard key={group.id} group={group} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
