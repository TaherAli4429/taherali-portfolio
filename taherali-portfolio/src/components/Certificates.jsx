import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, X } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import { useScrollLock } from '../context/scrollLock';
import {
  AnimatedText,
  FadeParagraph,
  TiltSpotlightCard,
} from '../animations/MotionPrimitives';

const Certificates = () => {
  const [activeCert, setActiveCert] = useState(null);
  const { lock, unlock } = useScrollLock();
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (activeCert) lock('cert-lightbox');
    else unlock('cert-lightbox');
    return () => unlock('cert-lightbox');
  }, [activeCert, lock, unlock]);

  useEffect(() => {
    if (!activeCert) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCert]);

  // Hide the entire section if no individual certificates are configured yet
  if (!certificatesData.items || certificatesData.items.length === 0) {
    return null;
  }

  return (
    <section
      id="certificates"
      className="bg-accent pt-24 pb-32 px-5 sm:px-8 md:px-12 w-full relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]" aria-hidden="true">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-20">
        <div className="mb-14 text-center">
          <AnimatedText
            as="h2"
            text={certificatesData.heading}
            mode="letter"
            className="text-4xl md:text-5xl font-black text-ink mb-4 tracking-tight uppercase"
          />
          <FadeParagraph
            delay={0.1}
            className="text-ink text-base md:text-lg font-bold max-w-lg mx-auto"
          >
            {certificatesData.subtitle}
          </FadeParagraph>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificatesData.items.map((cert, index) => (
            <TiltSpotlightCard
              key={cert.name}
              delay={index * 0.08}
              className="bg-ink text-white border border-white/10 rounded-3xl p-7 hover:border-accent-light transition-colors"
            >
              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="w-full h-full text-left flex flex-col justify-between gap-6 cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <span className="w-11 h-11 rounded-xl bg-accent text-ink flex items-center justify-center">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-accent-light font-bold">
                      {cert.issuer}
                    </span>
                  </div>
                  <AnimatedText
                    as="h3"
                    text={cert.name}
                    mode="word"
                    className="text-white text-xl font-black mb-2"
                  />
                  {cert.desc && (
                    <FadeParagraph className="text-white/70 text-sm leading-relaxed">
                      {cert.desc}
                    </FadeParagraph>
                  )}
                </div>

                <span className="font-mono text-xs text-accent-light font-bold uppercase tracking-wider">
                  {certificatesData.previewLabel} →
                </span>
              </button>
            </TiltSpotlightCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[950] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-heading"
          >
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduce ? { opacity: 0 } : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-white/15 max-w-2xl w-full rounded-3xl p-6 sm:p-8 relative text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label={certificatesData.closeLabel}
                className="min-w-[44px] min-h-[44px] absolute top-4 right-4 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <p className="text-accent-light text-xs font-mono font-bold uppercase tracking-widest mb-2 pr-12">
                {activeCert.issuer}
              </p>
              <h3 id="cert-modal-heading" className="text-2xl font-black mb-4">
                {activeCert.name}
              </h3>

              {activeCert.desc && (
                <p className="text-white/75 text-sm leading-relaxed mb-6">{activeCert.desc}</p>
              )}

              <div className="flex flex-wrap gap-3">
                {activeCert.link && (
                  <a
                    href={activeCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-ink font-bold text-sm hover:bg-accent-light transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{certificatesData.openUrlLabel}</span>
                  </a>
                )}
                {activeCert.verifyLink && (
                  <a
                    href={activeCert.verifyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white font-bold text-sm hover:bg-white hover:text-ink transition-colors"
                  >
                    <span>{certificatesData.verifyUrlLabel}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-white/10 text-white font-bold text-sm hover:bg-white/20 cursor-pointer"
                >
                  {certificatesData.closeLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-10 translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]" aria-hidden="true">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Certificates;

