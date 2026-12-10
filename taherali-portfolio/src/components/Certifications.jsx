import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, ExternalLink, X } from 'lucide-react';
import { CERTIFICATE_ITEMS, CERTIFICATES_DRIVE_URL } from '../data/portfolioData';
import SplitText from '../animations/SplitText';
import Reveal from '../animations/Reveal';
import { EASE_EDITORIAL } from '../constants/motion';

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certificates"
      className="relative bg-white text-[#0A0A0A] py-24 md:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-[#6E4BB4] font-semibold mb-4">
              Certifications
            </span>
            <h2 className="type-section text-[#0A0A0A]">
              <SplitText text="Credentials & certificates." mode="words" />
            </h2>
          </div>

          <a
            href={CERTIFICATES_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wipe inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#0A0A0A] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#8E6FCE] transition-colors"
          >
            <span>Open Drive Archive</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Certificate Placeholder Grid with Hover Zoom/Tilt & Lightbox Modal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATE_ITEMS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.08}>
              <motion.button
                type="button"
                onClick={() => setSelectedCert(cert)}
                whileHover={{ y: -6, rotateY: 3 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="w-full h-full text-left rounded-[var(--radius-md)] border border-black/10 bg-[#F6F5F9] p-6 hover:border-[#8E6FCE] transition-colors flex flex-col justify-between gap-6 group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-10 h-10 rounded-xl bg-[#0A0A0A] text-white flex items-center justify-center group-hover:bg-[#8E6FCE] transition-colors">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-black/15 text-black/70">
                      {cert.isPlaceholder ? 'Placeholder' : cert.year}
                    </span>
                  </div>

                  {cert.image && (
                    <div className="mb-4 rounded-lg overflow-hidden border border-black/10 aspect-[16/10]">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <h3 className="font-display text-xl font-bold text-[#0A0A0A] mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-black/60 mb-3">{cert.issuer}</p>
                  <p className="text-sm text-black/70 leading-relaxed">{cert.note}</p>
                </div>

                <div className="pt-4 border-t border-black/10 flex items-center justify-between font-mono text-xs text-[#6E4BB4] font-semibold">
                  <span>Open Lightbox</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[var(--radius-lg)] bg-[#121216] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-[#8E6FCE] block mb-2">
                {selectedCert.issuer}
              </span>
              <h3 id="cert-lightbox-title" className="font-display text-2xl font-bold mb-4">
                {selectedCert.title}
              </h3>

              {selectedCert.image ? (
                <div className="rounded-xl overflow-hidden border border-white/10 mb-5">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full h-auto object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-white/20 bg-white/[0.03] p-8 text-center mb-5">
                  <Award className="w-10 h-10 text-[#8E6FCE] mx-auto mb-3" aria-hidden="true" />
                  <p className="text-sm text-white/75 leading-relaxed">{selectedCert.note}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={selectedCert.url || CERTIFICATES_DRIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wipe inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8E6FCE] text-white text-xs font-bold"
                >
                  <span>{selectedCert.url ? 'Open Certificate Link' : 'Open Drive Archive'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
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
