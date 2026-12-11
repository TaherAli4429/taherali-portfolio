import { technicalSkills } from '../data/portfolioData';
import {
  AnimatedText,
  FadeParagraph,
  TiltSpotlightCard,
  VelocityMarquee,
} from '../animations/MotionPrimitives';

const TechnicalSkills = () => {
  return (
    <section
      id="skills"
      className="bg-[#0A0A0A] pt-24 pb-28 px-5 sm:px-8 md:px-12 lg:pl-24 w-full relative overflow-hidden"
    >
      {/* Subtle Teal Ambient Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-4 w-72 h-72 md:w-96 md:h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-4 w-72 h-72 md:w-96 md:h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-xs font-mono text-accent-light font-bold mb-6 bg-white/5 uppercase tracking-widest">
            {technicalSkills.badge}
          </div>
          <AnimatedText
            as="h2"
            text={technicalSkills.heading}
            mode="letter"
            className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4 uppercase"
          />
          <FadeParagraph
            delay={0.1}
            className="text-white/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            {technicalSkills.subtitle}
          </FadeParagraph>
        </div>

        {/* Opposing Velocity-Reactive Marquees */}
        <div className="space-y-3 mb-14 py-5 border-y border-white/10">
          <VelocityMarquee
            items={technicalSkills.marqueeRowA}
            direction="left"
            durationSec={22}
            renderItem={(skill) => (
              <span className="inline-block px-4 py-2 rounded-full bg-ink border border-white/15 font-mono text-xs font-semibold text-white uppercase tracking-wider">
                {skill}
              </span>
            )}
          />
          <VelocityMarquee
            items={technicalSkills.marqueeRowB}
            direction="right"
            durationSec={26}
            renderItem={(skill) => (
              <span className="inline-block px-4 py-2 rounded-full bg-accent text-ink font-mono text-xs font-bold uppercase tracking-wider">
                {skill}
              </span>
            )}
          />
        </div>

        {/* Resume-Grounded Skills Grid (Tilt + Spotlight on Desktop, Clean Stack on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {technicalSkills.categories.map((category, index) => (
            <TiltSpotlightCard
              key={category.title}
              delay={index * 0.06}
              className="bg-white/[0.04] border border-white/12 rounded-3xl p-7 hover:border-accent/45 transition-colors duration-300"
            >
              <AnimatedText
                as="h3"
                text={category.title}
                mode="word"
                className="text-white text-lg sm:text-xl font-black tracking-tight mb-5 pb-3 border-b border-white/10 uppercase"
              />
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 bg-white/5 border border-white/10 rounded-xl text-white/90 text-xs sm:text-sm font-semibold tracking-wide hover:bg-accent hover:text-ink hover:border-accent transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </TiltSpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
