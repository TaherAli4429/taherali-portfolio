import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { Download } from 'lucide-react';
import taherCutout from '../assets/taher-cutout.webp';
import { heroContent, personalInfo } from '../data/portfolioData';
import { Magnetic, WordReveal } from '../animations/MotionPrimitives';
import { useIsTouch } from '../animations/useIsTouch';

const Hero = ({ ready = true }) => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const lenis = useLenis();
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const hasVideo = Boolean(heroContent.videoSrc);

  const toggleVideo = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const scrollToTarget = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHireScroll = (e) => {
    e.preventDefault();
    scrollToTarget('contact');
  };

  const handleWorkScroll = (e) => {
    e.preventDefault();
    scrollToTarget('projects');
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] overflow-hidden bg-[#0A0A0A] flex flex-col justify-between"
      style={{
        background:
          'radial-gradient(ellipse 85% 75% at 72% 42%, rgba(18,165,140,0.44) 0%, rgba(11,107,92,0.24) 45%, #0A0A0A 86%)',
      }}
    >
      {/* Optional Auto-Detected Hero Video (hidden cleanly when heroContent.videoSrc is null) */}
      {hasVideo && (
        <video
          ref={videoRef}
          loop
          playsInline
          onLoadedData={() => setIsVideoReady(true)}
          onCanPlay={() => setIsVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${
            isVideoReady ? 'opacity-35' : 'opacity-0'
          }`}
        >
          <source src={heroContent.videoSrc} type="video/mp4" />
          {heroContent.videoUnsupportedText}
        </video>
      )}

      {/* Subtle Bottom Dark Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/85 via-transparent to-transparent z-[4]"
      />

      {/* Desktop Cutout Portrait Layer (Right/Center-Right on lg: >=1024px, Never Cropped) */}
      <motion.div
        style={
          shouldReduce || isTouch
            ? undefined
            : { y: photoY, scale: photoScale }
        }
        className="pointer-events-none hidden lg:flex absolute bottom-0 right-[4%] xl:right-[8%] h-[82svh] max-w-[46vw] z-[3] items-end justify-center"
      >
        <motion.img
          src={taherCutout}
          alt={personalInfo.portraitAlt}
          loading="eager"
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-auto object-contain object-bottom drop-shadow-[0_24px_60px_rgba(4,17,15,0.65)]"
        />
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10 lg:pl-24 lg:pr-12 pt-20 pb-28 lg:pt-28 lg:pb-16 flex-1 flex flex-col justify-between lg:justify-end">
        {/* Mobile & Tablet Portrait Block (<1024px — separated cleanly above text so face is NEVER covered or cropped) */}
        <div className="lg:hidden w-full flex justify-center items-end pt-1 pb-3 shrink-0">
          <div className="relative w-full max-w-[300px] md:max-w-[360px] h-[30svh] md:h-[38svh] min-h-[180px] max-h-[340px] flex items-end justify-center">
            <img
              src={taherCutout}
              alt={personalInfo.portraitAlt}
              loading="eager"
              className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_18px_40px_rgba(4,17,15,0.65)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0A0A0A] to-transparent"
            />
          </div>
        </div>

        {/* Bottom Text + Actions + Optional Video Reel Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 w-full">
          <div className="flex flex-col items-start text-left max-w-2xl w-full">
            <motion.span
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-accent-light mb-3"
            >
              {heroContent.titleHighlight}
            </motion.span>

            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight leading-[1.1]">
              <WordReveal
                text={heroContent.greeting}
                inView={false}
                animateNow={ready}
                delay={0.1}
              />
            </h1>

            <motion.p
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="text-white/80 text-sm sm:text-base md:text-lg font-medium mb-7 max-w-xl leading-relaxed"
            >
              {heroContent.subtitle}
            </motion.p>

            {/* CTA Buttons (all >= 44px height) */}
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="flex flex-row flex-wrap items-center gap-3 w-full"
            >
              <Magnetic>
                <a
                  href={heroContent.ctaPrimary.href}
                  onClick={handleWorkScroll}
                  className="min-h-[44px] inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm rounded-full bg-white text-ink font-bold hover:bg-accent-light transition-all duration-300 shadow-md"
                >
                  {heroContent.ctaPrimary.text}
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  onClick={handleHireScroll}
                  className="min-h-[44px] inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm rounded-full bg-[#0A0A0A]/55 border border-white/80 text-white font-bold hover:bg-accent hover:text-ink hover:border-accent transition-all duration-300 backdrop-blur-md"
                >
                  {heroContent.ctaSecondary.text}
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={heroContent.ctaResume.href}
                  download={personalInfo.resumeFileName}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm rounded-full bg-transparent border border-white/50 text-white font-bold hover:bg-white hover:text-ink transition-all duration-300 backdrop-blur-md"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{heroContent.ctaResume.text}</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Play Reel appears ONLY if a heroVideoSrc is configured */}
          {hasVideo && (
            <button
              type="button"
              onClick={toggleVideo}
              className="flex flex-row md:flex-col items-center gap-2 cursor-pointer group z-20"
            >
              <div className="w-12 h-12 md:w-20 md:h-20 rounded-full border border-white/30 bg-black/25 backdrop-blur-md flex justify-center items-center group-hover:bg-accent transition-all duration-300">
                {!isPlaying ? (
                  <svg className="w-5 h-5 md:w-7 md:h-7 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 md:w-7 md:h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                )}
              </div>
              <span className="text-white text-xs font-bold tracking-widest uppercase opacity-80">
                {!isPlaying ? heroContent.playLabel : heroContent.pauseLabel}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Scroll Down Chevron Cue */}
      <div className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
        <button
          type="button"
          onClick={() => scrollToTarget('about')}
          aria-label={heroContent.scrollAriaLabel}
          className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/80 hover:text-accent-light animate-bounce cursor-pointer"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
