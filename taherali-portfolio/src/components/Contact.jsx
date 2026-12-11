import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  contactData,
  emailjsConfig,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';
import { Magnetic } from '../animations/MotionPrimitives';
import { useIsTouch } from '../animations/useIsTouch';

const EASE = [0.22, 1, 0.36, 1];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GitHubIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const LinkedInIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

function getBengaluruTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

/**
 * Centered heading with letter-by-letter vertical reveal and flowing gradient through keyword.
 */
const AnimatedContactHeading = ({ prefix, keyword }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduce = useReducedMotion();

  const prefixWords = prefix.trim().split(' ');
  let letterIdx = 0;

  return (
    <h2
      ref={ref}
      aria-label={`${prefix}${keyword}`}
      className="font-black tracking-tight leading-[1.12] text-white text-center mx-auto max-w-4xl [overflow-wrap:anywhere]"
      style={{ fontSize: 'clamp(2.25rem, 6vw, 4.5rem)' }}
    >
      {prefixWords.map((word, wIdx) => (
        <span key={`pw-${wIdx}`} className="inline-block whitespace-nowrap mr-[0.26em]">
          {word.split('').map((ch) => {
            const idx = letterIdx++;
            if (shouldReduce) return <span key={idx}>{ch}</span>;
            return (
              <span
                key={idx}
                className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
              >
                <motion.span
                  aria-hidden="true"
                  className="inline-block"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={inView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                  transition={{ duration: 0.52, delay: idx * 0.025, ease: EASE }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}

      <span className="inline-block whitespace-nowrap">
        {keyword.split('').map((ch) => {
          const idx = letterIdx++;
          if (shouldReduce) {
            return (
              <span key={idx} className="text-accent-light">
                {ch}
              </span>
            );
          }
          return (
            <span
              key={idx}
              className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
            >
              <motion.span
                aria-hidden="true"
                className="inline-block contact-keyword-text"
                initial={{ y: '110%', opacity: 0 }}
                animate={inView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.025, ease: EASE }}
              >
                {ch}
              </motion.span>
            </span>
          );
        })}
      </span>
    </h2>
  );
};

/**
 * Bento card with staggered left entry, plus desktop-only 3D tilt, cursor spotlight,
 * and icon bounce on hover. Automatically disabled on touch & reduced motion.
 */
const BentoCard = ({ children, className = '', delay = 0 }) => {
  const cardRef = useRef(null);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 0, sy: 0, active: false });

  const enableInteractive = !isTouch && !shouldReduce;

  const handleMouseMove = (e) => {
    if (!enableInteractive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setTilt({
      rx: -((y / rect.height) - 0.5) * 7,
      ry: ((x / rect.width) - 0.5) * 7,
      sx: x,
      sy: y,
      active: true,
    });
  };

  return (
    <motion.div
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.52, delay, ease: EASE }}
      className={`min-w-0 ${enableInteractive ? '[perspective:900px]' : ''} ${className}`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))}
        animate={
          enableInteractive
            ? { rotateX: tilt.rx, rotateY: tilt.ry }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 230, damping: 22 }}
        className="group relative h-full min-w-0 rounded-2xl bg-[#071614]/80 backdrop-blur-md border border-white/12 hover:border-accent/55 transition-colors"
      >
        {enableInteractive && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-0"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${tilt.sx}px ${tilt.sy}px, rgba(18, 165, 140, 0.22), transparent 65%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full min-w-0">{children}</div>
      </motion.div>
    </motion.div>
  );
};

const Contact = () => {
  const sectionRef = useRef(null);
  const cursorGlowRef = useRef(null);
  const isTouch = useIsTouch();
  const shouldReduce = useReducedMotion();

  const [bengaluruTime, setBengaluruTime] = useState(getBengaluruTime);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [statusText, setStatusText] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [shakeTick, setShakeTick] = useState(0);

  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: true,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setBengaluruTime(getBengaluruTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleSectionMouseMove = (e) => {
    if (isTouch || shouldReduce || !sectionRef.current || !cursorGlowRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorGlowRef.current.style.transform = `translate3d(${x - 210}px, ${y - 210}px, 0)`;
    cursorGlowRef.current.style.opacity = '1';
  };

  const handleSectionMouseLeave = () => {
    if (cursorGlowRef.current) {
      cursorGlowRef.current.style.opacity = '0';
    }
  };

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const email = personalInfo.emails.primary;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedEmail(true);
    }
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const validateSingle = (name, value) => {
    if (name === 'firstName' && !String(value).trim()) {
      return contactData.fieldErrors.firstNameRequired;
    }
    if (name === 'email') {
      const trimmed = String(value).trim();
      if (!trimmed) return contactData.fieldErrors.emailRequired;
      if (!EMAIL_REGEX.test(trimmed)) return contactData.fieldErrors.emailInvalid;
    }
    if (name === 'message' && !String(value).trim()) {
      return contactData.fieldErrors.messageRequired;
    }
    if (name === 'permission' && !value) {
      return contactData.fieldErrors.permissionRequired;
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextVal = type === 'checkbox' ? checked : value;

    setFormState((prev) => ({
      ...prev,
      [name]: nextVal,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: validateSingle(name, nextVal),
      }));
    }

    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setStatusText('');
    }
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    setFocusedField(null);
    const err = validateSingle(name, type === 'checkbox' ? checked : value);
    if (err || fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const errors = {
      firstName: validateSingle('firstName', formState.firstName),
      email: validateSingle('email', formState.email),
      message: validateSingle('message', formState.message),
      permission: validateSingle('permission', formState.permission),
    };

    const hasErrors = Object.values(errors).some(Boolean);
    if (hasErrors) {
      setFieldErrors(errors);
      setStatus('error');
      setShakeTick((prev) => prev + 1);
      return;
    }

    setFieldErrors({});
    setStatus('sending');
    setStatusText('');

    const first = formState.firstName.trim();
    const last = formState.lastName.trim();
    const email = formState.email.trim();
    const msg = formState.message.trim();

    const isConfigured =
      Boolean(emailjsConfig.serviceId) &&
      emailjsConfig.serviceId !== 'your_service_id' &&
      Boolean(emailjsConfig.templateId) &&
      emailjsConfig.templateId !== 'your_template_id' &&
      Boolean(emailjsConfig.publicKey) &&
      emailjsConfig.publicKey !== 'your_public_key';

    if (!isConfigured) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${first} ${last}`.trim());
      const body = encodeURIComponent(`From: ${first} ${last}\nEmail: ${email}\n\n${msg}`);
      try {
        window.location.href = `mailto:${personalInfo.emails.primary}?subject=${subject}&body=${body}`;
        setStatus('success');
        setStatusText(contactData.draftOpenedLabel);
        setFormState((prev) => ({
          ...prev,
          firstName: '',
          lastName: '',
          email: '',
          message: '',
        }));
      } catch {
        setStatus('error');
        setStatusText(contactData.errorFailedLabel);
      }
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          first_name: first,
          last_name: last,
          user_email: email,
          message: msg,
          to_name: personalInfo.name,
        },
        emailjsConfig.publicKey
      );
      setStatus('success');
      setStatusText(contactData.sentLabel);
      setFormState((prev) => ({
        ...prev,
        firstName: '',
        lastName: '',
        email: '',
        message: '',
      }));
    } catch {
      setStatus('error');
      setStatusText(contactData.errorFailedLabel);
    }
  };

  const bentoLinks = [
    {
      key: 'call',
      label: contactData.cardLabels.call,
      value: personalInfo.phone,
      href: personalInfo.phoneHref,
      external: false,
      icon: Phone,
    },
    ...(socialLinks.whatsapp
      ? [
          {
            key: 'whatsapp',
            label: contactData.cardLabels.whatsapp,
            value: contactData.cardLabels.whatsappSub,
            href: socialLinks.whatsapp,
            external: true,
            icon: MessageCircle,
          },
        ]
      : []),
    {
      key: 'github',
      label: contactData.cardLabels.github,
      value: contactData.cardLabels.githubSub,
      href: socialLinks.github,
      external: true,
      icon: GitHubIcon,
    },
    ...(socialLinks.linkedin
      ? [
          {
            key: 'linkedin',
            label: contactData.cardLabels.linkedin,
            value: contactData.cardLabels.linkedinSub,
            href: socialLinks.linkedin,
            external: true,
            icon: LinkedInIcon,
          },
        ]
      : []),
  ];

  const isFloated = (field) =>
    focusedField === field || Boolean(formState[field] && formState[field].length > 0);

  const iconHoverClass =
    !isTouch && !shouldReduce
      ? 'group-hover:-translate-y-1 group-hover:scale-110 transition-transform duration-300'
      : '';

  const getFieldBoxClass = (field) => {
    if (fieldErrors[field]) {
      return 'border-rose-400 bg-rose-950/15 shadow-[0_0_0_2px_rgba(251,113,133,0.18)]';
    }
    if (focusedField === field) {
      return 'border-accent bg-[#09201C] shadow-[0_0_0_3px_rgba(18,165,140,0.22),0_0_24px_rgba(18,165,140,0.2)]';
    }
    return 'border-white/15 bg-ink/80 hover:border-white/25';
  };

  const getShakeAnimation = (field) =>
    fieldErrors[field] && !shouldReduce && shakeTick > 0
      ? { x: [0, -7, 7, -5, 5, 0] }
      : { x: 0 };

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="bg-[#07110F] text-white w-full relative pt-24 pb-36 sm:pb-40 lg:pt-28 lg:pb-28 px-4 sm:px-8 md:px-12 lg:pl-24"
    >
      {/* Top Animated Wave Divider transitioning smoothly from #0A0A0A above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-12 sm:h-16 md:h-20 overflow-hidden z-10"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="contact-wave-b absolute inset-y-0 -left-[8%] w-[116%] h-full"
        >
          <path
            d="M0,0 L1440,0 L1440,56 C1220,96 980,18 720,58 C460,96 220,24 0,62 Z"
            fill="#12A58C"
            fillOpacity="0.24"
          />
        </svg>
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="contact-wave-a absolute inset-y-0 -left-[8%] w-[116%] h-full"
        >
          <path
            d="M0,0 L1440,0 L1440,36 C1200,88 940,8 700,46 C440,86 200,12 0,48 Z"
            fill="#0A0A0A"
          />
        </svg>
      </div>

      {/* Dedicated Clipped Background Layer: Morphing Blobs + Desktop Cursor Gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div
          className="contact-blob absolute top-10 -left-24 w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(18, 165, 140, 0.34), rgba(11, 107, 92, 0.1) 64%, transparent 72%)',
          }}
        />
        <div
          className="contact-blob absolute bottom-6 -right-24 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] opacity-25"
          style={{
            animationDelay: '-6s',
            background:
              'radial-gradient(circle, rgba(126, 231, 211, 0.24), rgba(18, 165, 140, 0.08) 64%, transparent 72%)',
          }}
        />
        {!isTouch && !shouldReduce && (
          <div
            ref={cursorGlowRef}
            className="absolute top-0 left-0 w-[420px] h-[420px] rounded-full transition-opacity duration-300"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle, rgba(18, 165, 140, 0.16) 0%, rgba(126, 231, 211, 0.06) 45%, transparent 70%)',
            }}
          />
        )}
      </div>

      {/* Centered Content Container */}
      <div className="max-w-6xl mx-auto relative z-10 min-w-0">
        {/* Centered Header: Pulsing Badge + Animated Clamp Heading + Short Line */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-14 min-w-0">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-ink border border-accent/40 text-accent-light font-mono text-sm font-semibold mb-5">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shrink-0"
            />
            <span>{contactData.availabilityBadge}</span>
          </span>

          <AnimatedContactHeading
            prefix={contactData.headingPrefix}
            keyword={contactData.headingKeyword}
          />

          <p className="text-white/75 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed [overflow-wrap:anywhere]">
            {contactData.subtitle}
          </p>
        </div>

        {/* Two Columns on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start min-w-0">
          {/* LEFT COLUMN: Bento Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 min-w-0 w-full">
            {/* Email Card (Full Bento Width — email sits on full card width cleanly without awkward break) */}
            <BentoCard className="sm:col-span-2" delay={0.05}>
              <div className="p-4 flex flex-col gap-3 min-w-0">
                <div className="flex items-center justify-between gap-3 min-w-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-light flex items-center justify-center shrink-0 ${iconHoverClass}`}
                    >
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm text-accent-light font-semibold">
                      {contactData.cardLabels.email}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`${contactData.copyLabel} ${personalInfo.emails.primary}`}
                    className="min-w-[44px] min-h-[44px] shrink-0 px-3.5 rounded-xl bg-ink border border-white/15 hover:border-accent text-sm font-mono font-bold text-white hover:text-accent-light inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-accent-light shrink-0" aria-hidden="true" />
                        <span className="text-accent-light">{contactData.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{contactData.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${personalInfo.emails.primary}`}
                  className="min-h-[44px] flex items-center text-sm sm:text-base text-white font-bold [overflow-wrap:anywhere] group-hover:text-accent-light transition-colors min-w-0"
                >
                  {personalInfo.emails.primary}
                </a>
              </div>
            </BentoCard>

            {/* Call, WhatsApp, GitHub, LinkedIn Bento Tiles */}
            {bentoLinks.map((item, idx) => {
              const Icon = item.icon;
              return (
                <BentoCard key={item.key} delay={0.1 + idx * 0.05}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="min-h-[44px] h-full p-4 flex flex-col justify-between gap-4 min-w-0"
                  >
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 text-accent-light flex items-center justify-center shrink-0 ${iconHoverClass}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/50 group-hover:text-accent-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono text-sm text-accent-light font-semibold">
                        {item.label}
                      </span>
                      <span className="block text-sm text-white font-bold [overflow-wrap:anywhere] group-hover:text-accent-light transition-colors mt-0.5">
                        {item.value}
                      </span>
                    </div>
                  </a>
                </BentoCard>
              );
            })}

            {/* Location + Live Bengaluru Time Bento Card (Full Bento Width) */}
            <BentoCard className="sm:col-span-2" delay={0.32}>
              <div className="p-4 flex flex-wrap items-center justify-between gap-4 min-w-0">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-light flex items-center justify-center shrink-0 ${iconHoverClass}`}
                  >
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-sm text-accent-light font-semibold">
                      {contactData.locationLabel}
                    </span>
                    <span className="block text-sm sm:text-base text-white font-bold [overflow-wrap:anywhere]">
                      {contactData.locationValue}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-ink/85 border border-white/12 px-3.5 py-2 text-sm font-mono min-w-0">
                  <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span className="text-white/75">{contactData.localTimeLabel}:</span>
                  <span className="font-bold text-accent-light tabular-nums">
                    {bengaluruTime} IST
                  </span>
                </div>
              </div>
            </BentoCard>
          </div>

          {/* RIGHT COLUMN: Liquid Glass Form sliding in from right + Travelling Glowing Border */}
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7 w-full min-w-0"
          >
            <div className="relative p-[1.5px] rounded-3xl bg-accent/20 shadow-[0_24px_70px_rgba(4,17,15,0.65)] min-w-0">
              {/* Clipped Travelling Border Glow Track (0 overflow width leak) */}
              <div aria-hidden="true" className="contact-border-track">
                <div className="contact-border-beam" />
              </div>

              <div className="relative z-10 bg-[#071614]/92 backdrop-blur-xl rounded-[calc(1.5rem-1.5px)] p-5 sm:p-8 lg:p-10 min-w-0">
                <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-7 [overflow-wrap:anywhere]">
                  {contactData.responseNote}
                </p>

                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 w-full min-w-0">
                  {/* First & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 min-w-0">
                    <motion.div
                      animate={getShakeAnimation('firstName')}
                      transition={{ duration: 0.42 }}
                      className="min-w-0"
                    >
                      <div className={`relative rounded-xl border transition-all duration-200 ${getFieldBoxClass('firstName')}`}>
                        <label
                          htmlFor="firstName"
                          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                            isFloated('firstName')
                              ? 'top-2 text-sm text-accent-light font-semibold'
                              : 'top-4 text-base text-white/60'
                          }`}
                        >
                          {contactData.firstNameLabel} *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          autoComplete="given-name"
                          value={formState.firstName}
                          onFocus={() => setFocusedField('firstName')}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          aria-invalid={Boolean(fieldErrors.firstName)}
                          aria-describedby={fieldErrors.firstName ? 'err-firstName' : undefined}
                          className="w-full min-h-[60px] bg-transparent px-4 pt-7 pb-2 text-base text-white font-medium focus:outline-none rounded-xl"
                        />
                      </div>
                      {fieldErrors.firstName && (
                        <p id="err-firstName" role="alert" className="mt-1.5 text-sm font-medium text-rose-400">
                          {fieldErrors.firstName}
                        </p>
                      )}
                    </motion.div>

                    <div className="min-w-0">
                      <div className={`relative rounded-xl border transition-all duration-200 ${getFieldBoxClass('lastName')}`}>
                        <label
                          htmlFor="lastName"
                          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                            isFloated('lastName')
                              ? 'top-2 text-sm text-accent-light font-semibold'
                              : 'top-4 text-base text-white/60'
                          }`}
                        >
                          {contactData.lastNameLabel}
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          autoComplete="family-name"
                          value={formState.lastName}
                          onFocus={() => setFocusedField('lastName')}
                          onBlur={handleBlur}
                          onChange={handleChange}
                          className="w-full min-h-[60px] bg-transparent px-4 pt-7 pb-2 text-base text-white font-medium focus:outline-none rounded-xl"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email Address */}
                  <motion.div
                    animate={getShakeAnimation('email')}
                    transition={{ duration: 0.42 }}
                    className="min-w-0"
                  >
                    <div className={`relative rounded-xl border transition-all duration-200 ${getFieldBoxClass('email')}`}>
                      <label
                        htmlFor="email"
                        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                          isFloated('email')
                            ? 'top-2 text-sm text-accent-light font-semibold'
                            : 'top-4 text-base text-white/60'
                        }`}
                      >
                        {contactData.emailLabel} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        inputMode="email"
                        autoComplete="email"
                        value={formState.email}
                        onFocus={() => setFocusedField('email')}
                        onBlur={handleBlur}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                        className="w-full min-h-[60px] bg-transparent px-4 pt-7 pb-2 text-base text-white font-medium focus:outline-none rounded-xl"
                      />
                    </div>
                    {fieldErrors.email && (
                      <p id="err-email" role="alert" className="mt-1.5 text-sm font-medium text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </motion.div>

                  {/* Message */}
                  <motion.div
                    animate={getShakeAnimation('message')}
                    transition={{ duration: 0.42 }}
                    className="min-w-0"
                  >
                    <div className={`relative rounded-xl border transition-all duration-200 ${getFieldBoxClass('message')}`}>
                      <label
                        htmlFor="message"
                        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
                          isFloated('message')
                            ? 'top-2 text-sm text-accent-light font-semibold'
                            : 'top-4 text-base text-white/60'
                        }`}
                      >
                        {contactData.messageLabel} *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formState.message}
                        onFocus={() => setFocusedField('message')}
                        onBlur={handleBlur}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? 'err-message' : undefined}
                        className="w-full min-h-[144px] bg-transparent px-4 pt-8 pb-3 text-base text-white font-medium focus:outline-none resize-y rounded-xl"
                      />
                    </div>
                    {fieldErrors.message && (
                      <p id="err-message" role="alert" className="mt-1.5 text-sm font-medium text-rose-400">
                        {fieldErrors.message}
                      </p>
                    )}
                  </motion.div>

                  {/* Permission Checkbox */}
                  <motion.div
                    animate={getShakeAnimation('permission')}
                    transition={{ duration: 0.42 }}
                    className="min-w-0"
                  >
                    <label
                      htmlFor="permission"
                      className="min-h-[44px] inline-flex items-start gap-3 cursor-pointer text-sm text-white/85 leading-snug"
                    >
                      <input
                        type="checkbox"
                        id="permission"
                        name="permission"
                        checked={formState.permission}
                        onChange={handleChange}
                        className="mt-0.5 w-5 h-5 accent-accent rounded cursor-pointer shrink-0"
                      />
                      <span>{contactData.permissionLabel}</span>
                    </label>
                    {fieldErrors.permission && (
                      <p role="alert" className="mt-1 text-sm font-medium text-rose-400">
                        {fieldErrors.permission}
                      </p>
                    )}
                  </motion.div>

                  {/* Status Banner — Success shown ONLY on verified EmailJS resolve or mailto launch */}
                  {statusText && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="status"
                      className={`px-4 py-3 rounded-xl border text-sm font-semibold flex items-center gap-2.5 [overflow-wrap:anywhere] ${
                        status === 'success'
                          ? 'bg-accent/15 border-accent text-accent-light'
                          : 'bg-rose-500/10 border-rose-400/50 text-rose-300'
                      }`}
                    >
                      {status === 'success' && (
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{statusText}</span>
                    </motion.div>
                  )}

                  {/* Magnetic + Liquid Fill + Paper Plane Flyout + Checkmark Submit Button */}
                  <div className="pt-1">
                    <Magnetic className="w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="liquid-hover-btn min-h-[50px] w-full sm:w-auto px-8 py-3.5 rounded-full bg-accent text-ink font-bold text-base inline-flex items-center justify-center gap-3 shadow-lg cursor-pointer active:scale-[0.98] transition-transform"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden z-0"
                        >
                          <span className="liquid-hover-wave bg-accent-light" />
                        </span>

                        <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
                          {status === 'sending' ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
                              <span>{contactData.sendingLabel}</span>
                            </>
                          ) : status === 'success' ? (
                            <span className="relative inline-flex items-center gap-2">
                              {!shouldReduce && (
                                <motion.span
                                  aria-hidden="true"
                                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                  animate={{ x: 26, y: -24, opacity: 0, scale: 0.6 }}
                                  transition={{ duration: 0.45, ease: EASE }}
                                  className="pointer-events-none absolute -right-1 top-1/2 -translate-y-1/2"
                                >
                                  <Send className="w-4 h-4" />
                                </motion.span>
                              )}
                              <motion.span
                                initial={shouldReduce ? false : { scale: 0, rotate: -25 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                                className="inline-flex items-center"
                              >
                                <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
                              </motion.span>
                              <span>{statusText || contactData.sentLabel}</span>
                            </span>
                          ) : (
                            <>
                              <span>{contactData.sendLabel}</span>
                              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </>
                          )}
                        </span>
                      </button>
                    </Magnetic>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
