import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Phone,
} from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './BrandIcons';
import { EMAILJS_CONFIG, personalInfo, socialLinks } from '../data/portfolioData';
import Parallax from '../animations/Parallax';
import Magnetic from '../animations/Magnetic';
import { EASE_EDITORIAL } from '../constants/motion';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const FloatingField = ({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  multiline,
  shouldReduce,
}) => {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative pt-5">
      <label
        htmlFor={id}
        className={`absolute left-0 transition-all duration-200 pointer-events-none font-mono uppercase tracking-wider ${
          active
            ? 'top-0 text-[10px] text-white font-bold'
            : 'top-6 text-xs text-white/80'
        }`}
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={3}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required
          aria-invalid={Boolean(error)}
          className="w-full bg-transparent border-b border-white/40 pb-2.5 pt-1 text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:ring-1 focus-visible:ring-white resize-y"
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required
          aria-invalid={Boolean(error)}
          className="w-full bg-transparent border-b border-white/40 pb-2.5 pt-1 text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
        />
      )}

      <motion.span
        aria-hidden="true"
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: shouldReduce ? 0 : 0.25, ease: EASE_EDITORIAL }}
        className="block h-[2px] bg-[#22D3EE] origin-left -mt-[1px]"
      />
      {error && (
        <span className="mt-2 inline-block px-2.5 py-0.5 rounded bg-[#06080D]/90 text-xs text-[#FFB547] font-mono">
          {error}
        </span>
      )}
    </div>
  );
};

const Contact = () => {
  const shouldReduce = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | draft_opened | error
  const [feedback, setFeedback] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const isEmailJsConfigured = Boolean(
    EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && EMAILJS_CONFIG.publicKey
  );

  useEffect(() => {
    if (!toastMsg) return undefined;
    const t = setTimeout(() => setToastMsg(''), 2800);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setToastMsg(`Copied ${personalInfo.email}`);
    } catch {
      try {
        const tmp = document.createElement('textarea');
        tmp.value = personalInfo.email;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
        setToastMsg(`Copied ${personalInfo.email}`);
      } catch {
        setToastMsg(`Email: ${personalInfo.email}`);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status === 'sent' || status === 'draft_opened' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Name is required.';
    if (!formData.email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Valid email required.';
    }
    if (!formData.subject.trim()) next.subject = 'Subject is required.';
    if (formData.message.trim().length < 8) next.message = 'At least 8 characters.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      setFeedback('Please check the highlighted fields.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    if (!isEmailJsConfigured) {
      const subject = encodeURIComponent(formData.subject.trim());
      const body = encodeURIComponent(
        `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setStatus('draft_opened');
      setFeedback(`Opened prefilled email draft to ${personalInfo.email}.`);
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          to_name: personalInfo.name,
        },
        EMAILJS_CONFIG.publicKey
      );
      setStatus('sent');
      setFeedback('Message delivered successfully.');
      setFormData(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(`Delivery failed. Please email ${personalInfo.email} directly.`);
    }
  };

  const isSuccess = status === 'sent' || status === 'draft_opened';

  return (
    <section
      id="contact"
      className="relative bg-[#06080D] w-full min-h-[90vh] flex items-end pt-32 sm:pt-36 pb-0 overflow-hidden"
    >
      {/* Copy Email Toast (clears mobile SocialDock at bottom-5) */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-24 lg:bottom-6 right-4 sm:right-6 z-[950] px-4 py-2.5 rounded-full bg-[#22D3EE] text-[#06080D] font-mono text-xs font-bold flex items-center gap-2 shadow-xl max-w-[90vw]"
          >
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Giant Background Text with Scroll Parallax */}
      <Parallax
        yPercent={22}
        aria-hidden="true"
        className="pointer-events-none absolute top-8 inset-x-0 flex justify-center overflow-hidden select-none z-0"
      >
        <h2 className="font-display text-[clamp(4.4rem,20vw,18rem)] leading-[0.8] font-extrabold uppercase tracking-tighter text-white/90">
          Contact
        </h2>
      </Parallax>

      {/* Cobalt Form Card Overlay */}
      <div className="relative z-10 w-full flex justify-end mt-20 sm:mt-24 md:mt-32">
        <div className="bg-[#1F5BFF] w-full md:w-[88%] lg:w-[76%] rounded-tl-[28px] sm:rounded-tl-[32px] p-6 sm:p-12 md:p-14 text-white shadow-[-20px_-20px_70px_rgba(6,8,13,0.6)]">
          {/* Top Chip + Quick Contacts */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-white/20">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#06080D] font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] font-bold">
              Reach Me · {personalInfo.location}
            </span>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#06080D] text-white font-mono text-[11px] sm:text-xs hover:bg-[#22D3EE] hover:text-[#06080D] transition-colors cursor-pointer max-w-full"
              >
                <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{personalInfo.email}</span>
              </button>

              <a
                href={personalInfo.phoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/35 bg-[#06080D]/20 font-mono text-[11px] sm:text-xs text-white hover:bg-white hover:text-[#06080D] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{personalInfo.phone}</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FloatingField
                id="c-name"
                name="name"
                label="Name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                shouldReduce={shouldReduce}
              />
              <FloatingField
                id="c-email"
                name="email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                shouldReduce={shouldReduce}
              />
            </div>

            <FloatingField
              id="c-subject"
              name="subject"
              label="Subject"
              value={formData.subject}
              onChange={handleChange}
              error={errors.subject}
              shouldReduce={shouldReduce}
            />

            <FloatingField
              id="c-message"
              name="message"
              label="Message"
              value={formData.message}
              onChange={handleChange}
              error={errors.message}
              multiline
              shouldReduce={shouldReduce}
            />

            {feedback && (
              <motion.div
                initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="px-4 py-3 rounded-[12px] bg-[#06080D]/80 border border-white/20 font-mono text-xs text-white flex items-center gap-2"
              >
                {isSuccess && (
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
                )}
                <span>{feedback}</span>
              </motion.div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full border border-white/35 flex items-center justify-center hover:bg-white hover:text-[#06080D] transition-colors"
                >
                  <GitHubBrandIcon className="w-4 h-4" />
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-white/35 flex items-center justify-center hover:bg-white hover:text-[#06080D] transition-colors"
                >
                  <LinkedInBrandIcon className="w-4 h-4" />
                </a>
                <a
                  href={socialLinks.email}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border border-white/35 flex items-center justify-center hover:bg-white hover:text-[#06080D] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <Magnetic>
                <motion.button
                  layout={!shouldReduce}
                  type="submit"
                  disabled={status === 'sending'}
                  whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                  className={`inline-flex items-center justify-center gap-2.5 min-w-[186px] px-7 py-3.5 rounded-full font-bold text-sm transition-colors cursor-pointer ${
                    status === 'sent'
                      ? 'bg-[#22D3EE] text-[#06080D]'
                      : status === 'draft_opened'
                      ? 'bg-white text-[#06080D]'
                      : 'bg-[#06080D] text-white hover:bg-white hover:text-[#06080D]'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'sending' ? (
                      <motion.span
                        key="sending"
                        initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </motion.span>
                    ) : status === 'sent' ? (
                      <motion.span
                        key="sent"
                        initial={shouldReduce ? false : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Sent Successfully</span>
                      </motion.span>
                    ) : status === 'draft_opened' ? (
                      <motion.span
                        key="draft"
                        initial={shouldReduce ? false : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Draft Opened</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduce ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-2"
                      >
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
