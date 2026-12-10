import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  ZoomIn,
} from 'lucide-react';
import { CERTIFICATE_PLACEHOLDERS, CERTIFICATES_DRIVE_URL } from '../data/portfolioData';
import { useLenis } from '../animations/useLenis';
import SplitReveal from '../animations/SplitReveal';
import Reveal from '../animations/Reveal';
import AnimatedDivider from './AnimatedDivider';
import { EASE_EDITORIAL } from '../constants/motion';

const Certifications = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const { stop, start } = useLenis();
  const shouldReduce = useReducedMotion();

  const activeCert = activeIndex !== null ? CERTIFICATE_PLACEHOLDERS[activeIndex] : null;
  const totalCerts = CERTIFICATE_PLACEHOLDERS.length;

  useEffect(() => {
    if (activeIndex !== null) {
      stop('cert-lightbox');
    } else {
      start('cert-lightbox');
    }
    return () => start('cert-lightbox');
  }, [activeIndex, stop, start]);

  const stepLightbox = useCallback(
    (delta) => {
      setActiveIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + totalCerts) % totalCerts;
      });
    },
    [totalCerts]
  );

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, stepLightbox]);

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 [perspective:1100px]">
          {CERTIFICATE_PLACEHOLDERS.map((cert, idx) => {
            const isHovered = hoveredId === cert.id;
            return (
              <Reveal key={cert.id} delay={idx * 0.08}>
                <motion.button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setHoveredId(cert.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  whileHover={
                    shouldReduce
                      ? undefined
                      : { y: -7, rotateY: 5, rotateX: -2, scale: 1.025 }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-full h-full text-left rounded-[20px] bg-[#06080D] border border-white/15 hover:border-[#22D3EE] p-7 flex flex-col justify-between gap-6 transition-colors group cursor-pointer [transform-style:preserve-3d]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      {/* 3D Flip Seal Badge (Front: Award / Back on Hover: ZoomIn) */}
                      <div className="w-11 h-11 [perspective:600px]" aria-hidden="true">
                        <motion.div
                          animate={{ rotateY: !shouldReduce && isHovered ? 180 : 0 }}
                          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                          className="relative w-full h-full [transform-style:preserve-3d]"
                        >
                          <span className="absolute inset-0 rounded-[12px] bg-[#1F5BFF]/20 border border-[#1F5BFF]/45 text-[#22D3EE] flex items-center justify-center [backface-visibility:hidden]">
                            <Award className="w-5 h-5" />
                          </span>
                          <span className="absolute inset-0 rounded-[12px] bg-[#22D3EE] border border-[#22D3EE] text-[#06080D] flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                            <ZoomIn className="w-5 h-5" />
                          </span>
                        </motion.div>
                      </div>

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

                    {/* Zoomable Thumbnail or Styled Placeholder Preview Frame */}
                    <div className="mb-5 rounded-[12px] overflow-hidden border border-white/10 aspect-[16/9] bg-[#0C0F17] relative flex items-center justify-center">
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={cert.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center group-hover:scale-105 transition-transform duration-500">
                          <Award
                            className={`w-7 h-7 ${
                              cert.isPlaceholder ? 'text-[#FFB547]/80' : 'text-[#22D3EE]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                            {cert.isPlaceholder ? 'Certificate Image Slot' : 'Google Drive Folder'}
                          </span>
                        </div>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-[#22D3EE] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-white/55 mb-3">{cert.issuer}</p>
                    <p className="text-sm text-white/75 leading-relaxed">{cert.description}</p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-[#22D3EE]">
                    <span>Inspect Lightbox</span>
                    <ArrowUpRight
                      className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatedDivider fillColor="#06080D" position="bottom" variant="angle" />

      {/* Animated Lightbox (Lenis stopped while open) */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[950] bg-[#06080D]/85 backdrop-blur-xl flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              key={activeCert.id}
              initial={
                shouldReduce
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.9, filter: 'blur(8px)' }
              }
              animate={
                shouldReduce
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, filter: 'blur(0px)' }
              }
              exit={
                shouldReduce
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.92, filter: 'blur(6px)' }
              }
              transition={{ duration: shouldReduce ? 0 : 0.32, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[24px] bg-[#0C0F17] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close certificate lightbox"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 mb-2 pr-10">
                <span className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">
                  {activeCert.issuer}
                </span>
                <span className="font-mono text-[11px] text-white/40">
                  0{activeIndex + 1} / 0{totalCerts}
                </span>
              </div>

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
                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.url || CERTIFICATES_DRIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F5BFF] text-white text-xs font-bold hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors"
                  >
                    <span>{activeCert.url ? 'Open Certificate' : 'Open Drive Archive'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous certificate"
                    className="w-9 h-9 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-[#22D3EE] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next certificate"
                    className="w-9 h-9 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-[#22D3EE] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="px-4 py-2 rounded-full border border-white/20 text-xs font-bold text-white/80 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
