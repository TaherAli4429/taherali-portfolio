import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { AnimatedText, FadeParagraph } from '../animations/MotionPrimitives';

const Experience = () => {
  const timelineRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });

  return (
    <section
      id="experience"
      className="bg-accent pt-24 pb-32 px-5 sm:px-8 md:px-12 lg:pl-24 w-full relative overflow-hidden"
    >
      {/* Top Torn-Paper Divider transitioning from Dark #0A0A0A Projects */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]" aria-hidden="true">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-20">
        {/* Header (Dark ink #04110F text on solid teal bg-accent) */}
        <div className="mb-14 md:mb-16 text-center">
          <AnimatedText
            as="h2"
            text={experienceData.heading}
            mode="letter"
            className="text-4xl md:text-5xl font-black text-ink mb-4 tracking-tight uppercase"
          />
          <FadeParagraph
            delay={0.1}
            className="text-ink text-base md:text-lg font-bold max-w-xl mx-auto"
          >
            {experienceData.subtitle}
          </FadeParagraph>
        </div>

        {/* Scroll-Drawn Timeline + Experience Card */}
        <div ref={timelineRef} className="relative pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-ink/25 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduce ? 1 : scrollYProgress,
              originY: 0,
            }}
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-ink rounded-full"
          />

          <div className="flex flex-col gap-10">
            {experienceData.list.map((exp, idx) => (
              <div key={exp.organization} className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[34px] top-8 w-4 h-4 rounded-full bg-ink border-2 border-accent-light"
                />

                <motion.article
                  initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="bg-ink text-white rounded-3xl p-6 sm:p-9 border border-white/10 shadow-[0_24px_55px_rgba(4,17,15,0.4)]"
                >
                  <div className="flex flex-col md:flex-row gap-8 justify-between">
                    <div className="flex-1 md:border-r md:border-white/10 md:pr-8">
                      <span className="text-accent-light text-xs font-mono font-bold tracking-widest uppercase block mb-2">
                        {exp.duration}
                      </span>
                      <AnimatedText
                        as="h3"
                        text={exp.role}
                        mode="word"
                        className="text-white text-2xl sm:text-3xl font-black mb-1 tracking-tight"
                      />
                      <AnimatedText
                        as="p"
                        text={exp.organization}
                        mode="word"
                        delay={0.05}
                        className="text-accent text-base sm:text-lg font-black tracking-wide mb-4 uppercase"
                      />
                      <p className="text-white/70 text-sm font-medium mb-6 inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-accent-light shrink-0" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </p>

                      <div>
                        <h4 className="text-white/55 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                          {experienceData.technologiesTitle}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map((t, tIdx) => (
                            <motion.span
                              key={t}
                              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ delay: tIdx * 0.04 }}
                              className="px-3 py-1.5 text-xs font-mono font-bold text-white bg-white/5 rounded-full border border-white/15"
                            >
                              {t}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex-[1.4] flex flex-col justify-center">
                      <h4 className="text-white/60 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                        {experienceData.responsibilitiesTitle}
                      </h4>
                      <ul className="space-y-3.5">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <motion.li
                            key={rIdx}
                            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.4, delay: rIdx * 0.06 }}
                            className="flex items-start gap-3"
                          >
                            <ArrowRight
                              className="w-4 h-4 text-accent-light mt-1 shrink-0"
                              aria-hidden="true"
                            />
                            <p className="text-white/85 text-sm sm:text-base leading-relaxed font-medium">
                              {resp}
                            </p>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Torn-Paper Transition into Dark #0A0A0A Education */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-10 translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]" aria-hidden="true">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Experience;
