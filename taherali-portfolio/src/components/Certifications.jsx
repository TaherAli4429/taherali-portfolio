import { motion } from 'framer-motion';
import { certificationsData } from '../data/portfolioData';
import { ArrowUpRightIcon, FolderDriveIcon } from './Icons';
import { SectionHeader, SpotlightCard, MagneticWrapper } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const Certifications = () => {
  const hasIndividualEntries = certificationsData.entries.length > 0;

  return (
    <section
      id="certifications"
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#111318] overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          badge={certificationsData.badge}
          title="Verified"
          highlight="Credentials."
          subtitle={certificationsData.subheading}
        />

        {/* Primary Verified Resume Archive Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        >
          <SpotlightCard accent="lime" className="p-7 sm:p-10 hover:border-white/20">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-start gap-5 max-w-2xl">
                <div className="w-14 h-14 rounded-2xl bg-[#111318] border border-[#C8FF2E]/35 text-[#C8FF2E] flex items-center justify-center shrink-0 shadow-[0_0_25px_rgba(200,255,46,0.12)]">
                  <FolderDriveIcon className="w-7 h-7" />
                </div>

                <div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] uppercase tracking-widest text-[#C8FF2E] mb-3">
                    Resume Verified Link
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                    {certificationsData.archiveTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {certificationsData.archiveDescription}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <MagneticWrapper>
                  <a
                    href={certificationsData.archiveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C8FF2E] text-[#08090B] font-semibold text-sm sm:text-base hover:bg-[#d6ff5e] transition-colors shadow-[0_0_28px_rgba(200,255,46,0.2)] group"
                  >
                    <span>Open All Certificates</span>
                    <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticWrapper>
              </div>
            </div>

            {/* Individual Credentials Grid (when populated) OR Clean Extensible Ready State */}
            {hasIndividualEntries ? (
              <div className="mt-8 pt-8 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {certificationsData.entries.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-2xl bg-[#111318] border border-white/[0.08] p-6"
                  >
                    <h4 className="font-display text-lg font-bold text-white mb-1">
                      {cert.title}
                    </h4>
                    <p className="font-mono text-xs text-[#A1A1AA] mb-3">
                      {cert.issuer} · {cert.date}
                    </p>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C8FF2E] hover:underline"
                      >
                        <span>Verify Credential</span>
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#A1A1AA]">
                <span>
                  Individual certificate files are hosted externally in the linked resume archive above.
                </span>
                <span className="text-white/60">
                  Zero unverified credentials displayed
                </span>
              </div>
            )}
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
