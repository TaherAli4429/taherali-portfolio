import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, ExternalLink, X } from 'lucide-react';
import { CERTIFICATE_PLACEHOLDERS, CERTIFICATES_DRIVE_URL } from '../data/portfolioData';
import { useLenis } from '../animations/useLenis';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import AnimatedDivider from './AnimatedDivider';
import { EASE_EDITORIAL } from '../constants/motion';

const Certifications = () => {
  const [activeCert, setActiveCert] = useState(null);
  const { stop, start } = useLenis();

  useEffect(() => {
    if (activeCert) {
      stop('cert-lightbox');
    } else {
      start('cert-lightbox');
    }
    return () => start('cert-lightbox');
  }, [activeCert, stop, start]);

  useEffect(() => {
    if (!activeCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section
      id="certificates"
      className="relative bg-[#1F5BFF] text-white pt-28 pb-36 md:pt-32 md:pb-40 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <AnimatedDivider fillColor="#06080D" position="top" variant="wave" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#06080D] font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE] mb-4">
              Certifications
            </span>
            <h2 className="type-section text-white">
              <SplitReveal text="Verified Archive & Credentials" skewOnScroll />
            </h2>
          </div>

          <a
            href={CERTIFICATES_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#06080D] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors"
          >
            <span>Open Drive Folder</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 [perspective:1000px]">
          {CERTIFICATE_PLACEHOLDERS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.08}>
              <motion.button
                type="button"
                onClick={() => setActiveCert(cert)}
                whileHover={{ y: -6, rotateY: 5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="w-full h-full text-left rounded-[20px] bg-[#06080D] border border-white/15 hover:border-[#22D3EE] p-7 flex flex-col justify-between gap-6 transition-colors group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-10 h-10 rounded-[12px] bg-[#1F5BFF]/20 border border-[#1F5BFF]/40 text-[#22D3EE] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border ${
                        cert.isPlaceholder
                          ? 'border-[#FFB547]/40 text-[#FFB547] bg-[#FFB547]/10'
                          : 'border-[#22D3EE]/40 text-[#22D3EE] bg-[#22D3EE]/10'
                      }`}
                    >
                      {cert.isPlaceholder ? 'Placeholder' : cert.year}
                    </span>
                  </div>

                  {cert.image && (
                    <div className="mb-4 rounded-[12px] overflow-hidden border border-white/10 aspect-[16/10]">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-[#22D3EE] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-white/55 mb-3">{cert.issuer}</p>
                  <p className="text-sm text-white/75 leading-relaxed">{cert.description}</p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-[#22D3EE]">
                  <span>Inspect Lightbox</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatedDivider fillColor="#06080D" position="bottom" variant="angle" />

      {/* Animated Lightbox (Lenis stopped while open) */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[950] bg-[#06080D]/85 backdrop-blur-xl flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[24px] bg-[#0C0F17] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate lightbox"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-[#22D3EE] block mb-2">
                {activeCert.issuer}
              </span>
              <h3 id="cert-modal-title" className="font-display text-2xl font-bold mb-4">
                {activeCert.title}
              </h3>

              {activeCert.image ? (
                <div className="rounded-[12px] overflow-hidden border border-white/10 mb-5">
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-auto object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-[12px] border border-dashed border-white/20 bg-[#06080D] p-8 text-center mb-5">
                  <Award className="w-10 h-10 text-[#22D3EE] mx-auto mb-3" aria-hidden="true" />
                  <p className="text-sm text-white/75 leading-relaxed">{activeCert.description}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={activeCert.url || CERTIFICATES_DRIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F5BFF] text-white text-xs font-bold hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors"
                >
                  <span>{activeCert.url ? 'Open Certificate' : 'Open Drive Archive'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-bold text-white/80 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
