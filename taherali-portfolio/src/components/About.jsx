import { motion, useReducedMotion } from 'framer-motion';
import taherCutout from '../assets/taher-cutout.webp';
import { aboutContent, personalInfo } from '../data/portfolioData';
import { LineReveal } from '../animations/MotionPrimitives';
import { useIsTouch } from '../animations/useIsTouch';

// High-craft inline brand SVGs (Flutter, Dart, Java, Python, Spring Boot)
const TechLogo = ({ name }) => {
  if (name === 'Flutter') {
    return (
      <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128" fill="none" aria-hidden="true">
        <rect width="128" height="128" rx="24" fill="#04110F" />
        <path d="M71 20L27 64l13.6 13.6L98 20H71z" fill="#7EE7D3" />
        <path d="M71 60.5L47.5 84l13.6 13.6L98 60.5H71z" fill="#12A58C" />
        <path d="M61.1 97.6l10 10H98L74.7 84 61.1 97.6z" fill="#0B6B5C" />
      </svg>
    );
  }
  if (name === 'Dart') {
    return (
      <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128" fill="none" aria-hidden="true">
        <rect width="128" height="128" rx="24" fill="#04110F" />
        <path d="M40 38l30-14 34 34v30L74 104 40 70V38z" fill="#12A58C" />
        <path d="M40 38l48 16 16 34H60L40 68V38z" fill="#7EE7D3" fillOpacity="0.85" />
      </svg>
    );
  }
  if (name === 'Java') {
    return (
      <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128" fill="none" aria-hidden="true">
        <rect width="128" height="128" rx="24" fill="#04110F" />
        <g stroke="#7EE7D3" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M50 32 Q 55 22, 50 14" />
          <path d="M64 34 Q 69 20, 64 14" />
          <path d="M78 32 Q 83 22, 78 14" />
          <path d="M36 46 H90 L82 92 C82 102, 44 102, 44 92 Z" fill="#12A58C" fillOpacity="0.25" />
          <path d="M90 54 C102 54, 102 74, 87 78" />
          <path d="M32 108 H96" />
        </g>
      </svg>
    );
  }
  if (name === 'Python') {
    return (
      <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128" fill="none" aria-hidden="true">
        <rect width="128" height="128" rx="24" fill="#04110F" />
        <path
          d="M63.5 22c-16 0-15 7-15 7v10h15.5v4H42s-10.5-1.2-10.5 14.5 9.2 15 9.2 15h5.5V63.5s-.3-9.2 9-9.2h15.2s8.5.1 8.5-8.2V30.5S80.2 22 63.5 22z"
          fill="#7EE7D3"
        />
        <path
          d="M64.5 106c16 0 15-7 15-7V89H64v-4h22s10.5 1.2 10.5-14.5-9.2-15-9.2-15h-5.5V64.5s.3 9.2-9 9.2H57.6s-8.5-.1-8.5 8.2v15.6S47.8 106 64.5 106z"
          fill="#12A58C"
        />
      </svg>
    );
  }
  return (
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128" fill="none" aria-hidden="true">
      <rect width="128" height="128" rx="24" fill="#04110F" />
      <polygon points="64,20 102,42 102,86 64,108 26,86 26,42" stroke="#7EE7D3" strokeWidth="6" fill="#12A58C" fillOpacity="0.22" />
      <path d="M64 40v36M48 62l16-22 16 22" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const About = ({ landed = false }) => {
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();

  const cardActive = shouldReduce ? true : landed;

  return (
    <section
      id="about"
      className="bg-accent pt-20 pb-36 md:pt-24 md:pb-44 px-5 sm:px-8 md:px-12 lg:pl-24 w-full relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-14 lg:gap-16 items-start">
        {/* Left Side: Scrub-Target ID Card (Bounces on land -> Pendulum swing + Desktop drag) */}
        <div className="flex flex-col items-center w-full md:w-[320px] shrink-0 mt-10 md:mt-0">
          <div className="relative flex justify-center w-full">
            {/* Static un-transformed target mirror matching the card portrait slot pixel-for-pixel */}
            <div
              aria-hidden="true"
              className="invisible pointer-events-none select-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[275px] rounded-2xl p-3"
            >
              <div className="w-10 h-2.5 mx-auto mb-2.5" />
              <div className="w-full aspect-[3/3.4] overflow-hidden rounded-xl flex items-end justify-center pt-3">
                <div data-fly="about-target" className="w-full h-full" />
              </div>
              <div className="pt-3 px-1 text-xs font-mono">
                <span>{personalInfo.firstName}</span>
              </div>
            </div>

            {/* Fading Card Shell + Lanyard Backing */}
            <div
              data-fly="about-card-bg"
              className="relative flex justify-center w-full transition-none"
              style={{ opacity: shouldReduce ? 1 : undefined }}
            >
              {/* Lanyard Strap */}
              <div
                aria-hidden="true"
                className="absolute -top-28 left-1/2 w-3 h-36 bg-ink -translate-x-1/2 shadow-inner z-0"
              />
              {/* Lanyard Clip */}
              <div
                aria-hidden="true"
                className="absolute -top-4 left-1/2 w-6 h-10 bg-white/80 rounded border border-ink/20 -translate-x-1/2 z-10 shadow-md"
              />

              {/* Hanging ID Badge with Landing Bounce + Gentle Pendulum + Desktop Drag */}
              <motion.div
                key={cardActive && !shouldReduce ? 'landed' : 'idle'}
                initial={
                  cardActive && !shouldReduce
                    ? { y: 8, scale: 0.97, rotate: 0 }
                    : { y: 0, scale: 1, rotate: 0 }
                }
                animate={
                  shouldReduce
                    ? { y: 0, scale: 1, rotate: 0 }
                    : cardActive
                    ? {
                        y: [8, -4, 0],
                        scale: [0.97, 1.035, 1],
                        rotate: [0, -2.2, 1.8, -2.2],
                      }
                    : { y: 0, scale: 1, rotate: 0 }
                }
                transition={
                  shouldReduce
                    ? { duration: 0 }
                    : cardActive
                    ? {
                        y: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
                        scale: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
                        rotate: {
                          delay: 0.45,
                          duration: 5.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }
                    : { duration: 0.25 }
                }
                drag={!isTouch && !shouldReduce && cardActive}
                dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
                dragElastic={0.35}
                whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                style={{ transformOrigin: '50% -20px' }}
                className={`bg-ink w-full max-w-[275px] rounded-2xl p-3 shadow-[0_20px_45px_rgba(4,17,15,0.45)] relative z-20 ${
                  !isTouch && !shouldReduce && cardActive ? 'cursor-grab' : ''
                }`}
              >
                {/* Cutout Slot */}
                <div
                  aria-hidden="true"
                  className="w-10 h-2.5 bg-accent/80 rounded-full mx-auto mb-2.5"
                />

                {/* Portrait Cutout Container */}
                <div className="w-full aspect-[3/3.4] overflow-hidden rounded-xl bg-gradient-to-b from-accent-dark to-ink flex items-end justify-center pt-3">
                  <img
                    data-fly="about-img"
                    src={taherCutout}
                    alt={personalInfo.portraitAlt}
                    loading="eager"
                    style={{ opacity: shouldReduce ? 1 : 0 }}
                    className="w-full h-full object-contain object-bottom pointer-events-none"
                  />
                </div>

                <div className="pt-3 px-1 flex items-center justify-between text-xs font-mono">
                  <span className="text-white font-bold">{personalInfo.firstName}</span>
                  <span className="text-accent-light">{aboutContent.badgeRoleTag}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Side: Bio Content (Ink text on Teal solid background per spec) */}
        <div className="flex-1 mt-4 md:mt-0 relative z-20">
          <LineReveal>
            <h2 className="text-4xl md:text-5xl font-black text-ink mb-5 tracking-tight">
              {aboutContent.heading}
            </h2>
          </LineReveal>

          <motion.p
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="text-base sm:text-lg font-bold mb-8 leading-relaxed max-w-3xl text-ink"
          >
            {aboutContent.bio}
          </motion.p>

          {/* Interests Strip */}
          <div className="mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink/80 block mb-3">
              {aboutContent.interestsLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {aboutContent.interests.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full bg-ink text-white font-mono text-xs font-semibold"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Icons Row (Flutter, Dart, Java, Python, Spring Boot) */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {aboutContent.stackIcons.map((name, idx) => (
              <motion.div
                key={name}
                initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={isTouch || shouldReduce ? undefined : { y: -4, scale: 1.06 }}
                className="flex flex-col items-center gap-2"
              >
                <TechLogo name={name} />
                <span className="text-xs font-bold text-ink uppercase tracking-wider font-mono">
                  {name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Torn-paper divider into dark #0A0A0A Skills section */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0A0A0A]" aria-hidden="true">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default About;
