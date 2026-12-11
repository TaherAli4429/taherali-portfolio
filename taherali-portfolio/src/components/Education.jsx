import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import {
  AnimatedText,
  FadeParagraph,
  TiltSpotlightCard,
} from '../animations/MotionPrimitives';

const Education = () => {
  const timelineRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 70%'],
  });

  return (
    <section
      id="education"
      className="bg-[#0A0A0A] pt-24 pb-32 px-5 sm:px-8 md:px-12 lg:pl-24 w-full relative overflow-hidden bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      {/* Subtle Teal Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] bg-accent/8 rounded-full blur-[140px] pointer-events-none z-0"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14 md:mb-16 text-center">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-mono uppercase tracking-widest text-accent-light font-bold mb-6 bg-white/5">
            {educationData.badge}
          </div>
          <AnimatedText
            as="h2"
            text={educationData.heading}
            mode="letter"
            className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase"
          />
          <FadeParagraph
            delay={0.1}
            className="text-white/65 text-base md:text-lg max-w-lg mx-auto font-medium"
          >
            {educationData.subtitle}
          </FadeParagraph>
        </div>

        {/* Scroll-Drawn Timeline */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-white/15 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduce ? 1 : scrollYProgress,
              originY: 0,
            }}
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-accent rounded-full"
          />

          <div className="flex flex-col gap-7">
            {educationData.list.map((edu, index) => (
              <div key={edu.institution} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[34px] top-8 w-4 h-4 rounded-full bg-[#0A0A0A] border-2 border-accent"
                />

                <TiltSpotlightCard
                  delay={index * 0.1}
                  className="bg-white/5 border border-white/12 rounded-3xl p-6 sm:p-8 hover:border-accent/45 transition-colors relative"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1">
                      <span className="text-accent-light text-xs font-mono font-bold tracking-widest uppercase block mb-2">
                        {edu.duration}
                      </span>
                      <AnimatedText
                        as="h3"
                        text={edu.degree}
                        mode="word"
                        className="text-white text-2xl md:text-3xl font-black mb-2 tracking-tight"
                      />
                      <p className="text-white/90 text-base sm:text-lg font-bold tracking-wide uppercase mb-3 inline-flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                        <AnimatedText as="span" text={edu.institution} mode="word" delay={0.05} />
                      </p>
                      <p className="text-white/60 text-sm font-medium flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span>{edu.location}</span>
                      </p>
                    </div>

                    <div className="flex shrink-0 self-start md:self-center">
                      <div
                        className={`rounded-2xl py-3 px-5 text-center border ${
                          edu.isPursuing
                            ? 'bg-accent border-accent text-ink'
                            : 'bg-white/5 border-white/15 text-white'
                        }`}
                      >
                        <span
                          className={`text-[10px] font-mono font-bold uppercase tracking-widest block mb-0.5 ${
                            edu.isPursuing ? 'text-ink/80' : 'text-white/60'
                          }`}
                        >
                          {educationData.statusLabel}
                        </span>
                        <span className="text-sm font-black tracking-wide inline-flex items-center gap-2">
                          {edu.isPursuing && !shouldReduce && (
                            <span className="w-2 h-2 rounded-full bg-ink animate-pulse" aria-hidden="true" />
                          )}
                          <span>{edu.status}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
