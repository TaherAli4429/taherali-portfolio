import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Smartphone, Wrench } from 'lucide-react';
import { skillsContent } from '../data/portfolioData';
import SplitReveal from '../animations/SplitReveal';
import Marquee from '../animations/Marquee';
import { TechBadgeIcon } from './BrandIcons';
import { EASE_EDITORIAL } from '../constants/motion';

const CARD_ICONS = {
  languages: Code2,
  mobile: Smartphone,
  backend: Database,
  tools: Wrench,
};

const SpotlightTiltCard = ({ card, index }) => {
  const shouldReduce = useReducedMotion();
  const cardRef = useRef(null);
  const [state, setState] = useState({ rx: 0, ry: 0, sx: 0, sy: 0, active: false });
  const Icon = CARD_ICONS[card.id] || Code2;

  const onMove = (e) => {
    if (shouldReduce || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setState({
      rx: -((y / r.height) - 0.5) * 9,
      ry: ((x / r.width) - 0.5) * 9,
      sx: x,
      sy: y,
      active: true,
    });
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
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={() => setState((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))}
        animate={{ rotateX: state.rx, rotateY: state.ry }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="relative h-full rounded-[20px] bg-[#0C0F17] border border-white/12 hover:border-[#22D3EE]/60 p-6 overflow-hidden transition-colors"
      >
        {/* Cursor-Following Cyan Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${state.sx}px ${state.sy}px, rgba(34,211,238,0.14), transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
            <h3 className="font-display text-lg font-bold text-white">{card.title}</h3>
            <Icon className="w-5 h-5 text-[#22D3EE]" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-2">
            {card.skills.map((skill, sIdx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.05 + sIdx * 0.04 }}
                className="px-3.5 py-2 rounded-[12px] bg-white/[0.04] border border-white/10 font-mono text-xs text-white/90 hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const TechnicalSkills = () => {
  return (
    <section
      id="skills"
      className="relative bg-[#06080D] text-white py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-14">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-4">
          {skillsContent.badge}
        </span>
        <h2 className="type-section text-white">
          <SplitReveal text={skillsContent.heading} skewOnScroll />
        </h2>
      </div>

      {/* Two Opposing Marquees whose speed reacts to Lenis scroll velocity */}
      <div className="space-y-4 mb-16 border-y border-white/10 py-6 bg-[#0C0F17]">
        <Marquee
          items={skillsContent.marqueeRowA}
          direction="left"
          speed={48}
          renderItem={(label) => (
            <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#06080D] border border-white/12 font-mono text-xs uppercase tracking-wider text-white">
              <TechBadgeIcon name={label} className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>{label}</span>
            </span>
          )}
        />
        <Marquee
          items={skillsContent.marqueeRowB}
          direction="right"
          speed={52}
          renderItem={(label) => (
            <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#1F5BFF]/15 border border-[#1F5BFF]/40 font-mono text-xs uppercase tracking-wider text-white">
              <TechBadgeIcon name={label} className="w-3.5 h-3.5 text-[#FFB547]" />
              <span>{label}</span>
            </span>
          )}
        />
      </div>

      {/* 4 Grouped 3D-Tilt Spotlight Cards */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skillsContent.cards.map((card, idx) => (
            <SpotlightTiltCard key={card.id} card={card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
