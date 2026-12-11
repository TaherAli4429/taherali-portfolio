import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  contactData,
  emailjsConfig,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';
import { WordReveal } from '../animations/MotionPrimitives';

const EASE = [0.22, 1, 0.36, 1];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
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

const Contact = () => {
  const shouldReduce = useReducedMotion();
  const [bengaluruTime, setBengaluruTime] = useState(getBengaluruTime);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [statusText, setStatusText] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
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

  const linkCards = [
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

  return (
    <section
      id="contact"
      className="bg-[#0A0A0A] text-white w-full relative overflow-hidden pt-20 pb-36 sm:pb-40 lg:py-28 px-5 sm:px-8 md:px-12 lg:pl-24 border-t border-white/10"
    >
      {/* Slow Morphing Liquid Background Blobs (transform & border-radius only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div
          className="contact-blob absolute -top-24 -left-20 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(18, 165, 140, 0.34), rgba(11, 107, 92, 0.1) 64%, transparent 72%)',
          }}
        />
        <div
          className="contact-blob absolute bottom-8 -right-24 w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] opacity-25"
          style={{
            animationDelay: '-6s',
            background:
              'radial-gradient(circle, rgba(126, 231, 211, 0.24), rgba(18, 165, 140, 0.08) 64%, transparent 72%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN: Status Badge, WordReveal Heading, Live Bengaluru Time, Interactive Contact Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-ink border border-accent/40 text-accent-light font-mono text-sm font-semibold">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shrink-0"
              />
              <span>{contactData.availabilityBadge}</span>
            </span>
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.18] mb-4">
              <WordReveal text={contactData.heading} delay={0.05} />
            </h2>
            <p className="text-white/75 text-base leading-relaxed max-w-md">
              {contactData.subtitle}
            </p>
          </div>

          {/* Bengaluru Local Time */}
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-mono text-white/80 bg-[#071513]/85 border border-white/10 rounded-xl px-3.5 py-2.5 w-fit max-w-full">
            <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{contactData.localTimeLabel}:</span>
            <span className="font-bold text-accent-light tabular-nums shrink-0">
              {bengaluruTime} IST
            </span>
          </div>

          {/* Contact Cards Stack */}
          <div className="flex flex-col gap-3">
            {/* Primary Email Card with dedicated >=44px Copy Button */}
            <motion.div
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
              className="bg-[#071513]/85 backdrop-blur-md border border-white/10 hover:border-accent/55 rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-2.5 sm:gap-3 transition-colors"
            >
              <a
                href={`mailto:${personalInfo.emails.primary}`}
                className="min-h-[44px] flex-1 min-w-0 flex items-center gap-2.5 sm:gap-3.5 text-left group"
              >
                <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-light flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-sm text-accent-light font-semibold">
                    {contactData.cardLabels.email}
                  </span>
                  <span className="block text-sm sm:text-base text-white font-bold truncate group-hover:text-accent-light transition-colors">
                    {personalInfo.emails.primary}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`${contactData.copyLabel} ${personalInfo.emails.primary}`}
                className="min-w-[44px] min-h-[44px] shrink-0 px-3 sm:px-3.5 rounded-xl bg-ink border border-white/15 hover:border-accent text-sm font-mono font-bold text-white hover:text-accent-light inline-flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer"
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
            </motion.div>

            {/* Remaining Contact Channel Cards */}
            {linkCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.key}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.06, ease: EASE }}
                  className="min-h-[44px] bg-[#071513]/85 backdrop-blur-md border border-white/10 hover:border-accent/55 rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3 group transition-colors"
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span className="w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-light flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-sm text-accent-light font-semibold">
                        {item.label}
                      </span>
                      <span className="block text-sm sm:text-base text-white font-bold truncate group-hover:text-accent-light transition-colors">
                        {item.value}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-white/50 group-hover:text-accent-light group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Glass Form with Animated Glowing Border, Floating Labels (>=14px), & Inline Validation */}
        <motion.div
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="lg:col-span-7 w-full"
        >
          <div className="contact-glow-border shadow-[0_24px_70px_rgba(4,17,15,0.65)]">
            <div className="relative z-10 bg-[#071513]/95 backdrop-blur-xl rounded-[calc(1.5rem-1.5px)] p-6 sm:p-8 lg:p-10">
              <p className="text-sm text-white/75 leading-relaxed mb-7">
                {contactData.responseNote}
              </p>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 w-full">
                {/* First & Last Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div
                      className={`relative rounded-xl border bg-ink/80 transition-colors ${
                        fieldErrors.firstName
                          ? 'border-rose-400'
                          : focusedField === 'firstName'
                          ? 'border-accent'
                          : 'border-white/15'
                      }`}
                    >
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
                  </div>

                  <div>
                    <div
                      className={`relative rounded-xl border bg-ink/80 transition-colors ${
                        focusedField === 'lastName' ? 'border-accent' : 'border-white/15'
                      }`}
                    >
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

                {/* Email Field */}
                <div>
                  <div
                    className={`relative rounded-xl border bg-ink/80 transition-colors ${
                      fieldErrors.email
                        ? 'border-rose-400'
                        : focusedField === 'email'
                        ? 'border-accent'
                        : 'border-white/15'
                    }`}
                  >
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
                </div>

                {/* Message Field */}
                <div>
                  <div
                    className={`relative rounded-xl border bg-ink/80 transition-colors ${
                      fieldErrors.message
                        ? 'border-rose-400'
                        : focusedField === 'message'
                        ? 'border-accent'
                        : 'border-white/15'
                    }`}
                  >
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
                </div>

                {/* Permission Checkbox (minimum 14px text-sm everywhere in form) */}
                <div>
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
                </div>

                {/* Delivery Feedback Banner (>=14px) */}
                {statusText && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    className={`px-4 py-3 rounded-xl border text-sm font-semibold flex items-center gap-2.5 ${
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

                {/* Liquid Fill Hover Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="liquid-hover-btn min-h-[50px] w-full sm:w-auto px-8 py-3.5 rounded-full bg-accent text-ink font-bold text-base inline-flex items-center justify-center gap-3 shadow-lg cursor-pointer active:scale-[0.98] transition-transform"
                  >
                    <span
                      aria-hidden="true"
                      className="liquid-hover-wave bg-accent-light"
                    />
                    <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
                          <span>{contactData.sendingLabel}</span>
                        </>
                      ) : status === 'success' ? (
                        <motion.span
                          initial={{ scale: 0.85, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
                          <span>{statusText || contactData.sentLabel}</span>
                        </motion.span>
                      ) : (
                        <>
                          <span>{contactData.sendLabel}</span>
                          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
