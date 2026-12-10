import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './BrandIcons';
import {
  contactContent,
  EMAILJS_CONFIG,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';
import { MagneticButton, SplitLineReveal } from './MotionHelpers';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | draft_opened | error
  const [feedback, setFeedback] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  const isEmailJsConfigured = Boolean(
    EMAILJS_CONFIG.serviceId &&
      EMAILJS_CONFIG.templateId &&
      EMAILJS_CONFIG.publicKey
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setToastOpen(true);
      setTimeout(() => setToastOpen(false), 2600);
    } catch {
      setToastOpen(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Name is required.';
    if (!formData.email.trim()) {
      next.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!formData.subject.trim()) next.subject = 'Subject is required.';
    if (formData.message.trim().length < 8) {
      next.message = 'Message must be at least 8 characters.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      setFeedback('Please review the highlighted fields.');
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
      setFeedback(
        `Opened a prefilled email draft to ${personalInfo.email} in your mail client.`
      );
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
      setFeedback(`Automatic delivery failed. Please email ${personalInfo.email} directly.`);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t transition-colors duration-500"
      style={{
        backgroundColor: 'var(--invert-bg)',
        borderColor: 'var(--invert-border)',
        color: 'var(--invert-ink)',
      }}
    >
      {/* Copy Email Toast */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-6 right-6 z-[900] px-4 py-2.5 rounded-[var(--radius-sm)] font-mono text-xs flex items-center gap-2 shadow-lg"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copied {personalInfo.email}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1440px] mx-auto">
        {/* Big Typographic CTA Header */}
        <div
          className="pb-14 mb-14 border-b grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
          style={{ borderColor: 'var(--invert-border)' }}
        >
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] block mb-4" style={{ color: 'var(--accent)' }}>
              {contactContent.index} / {contactContent.label}
            </span>
            <h2 className="display-hero">
              <SplitLineReveal text={contactContent.headline} inView />
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--invert-muted)' }}>
              {contactContent.subline}
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)] border font-mono text-xs cursor-pointer transition-colors"
                  style={{
                    borderColor: 'var(--invert-border)',
                    color: 'var(--invert-ink)',
                  }}
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
              </MagneticButton>

              <a
                href={socialLinks.email}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)] font-mono text-xs"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Grid: Direct Channels + Working Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Channels */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={personalInfo.phoneHref}
              className="flex items-center justify-between p-4 rounded-[var(--radius-md)] border transition-opacity hover:opacity-85"
              style={{ borderColor: 'var(--invert-border)' }}
            >
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest block" style={{ color: 'var(--invert-muted)' }}>
                    Phone
                  </span>
                  <span className="text-sm font-medium">{personalInfo.phone}</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-[var(--radius-md)] border transition-opacity hover:opacity-85"
              style={{ borderColor: 'var(--invert-border)' }}
            >
              <div className="flex items-center gap-3">
                <GitHubBrandIcon className="w-4 h-4 text-[var(--accent)]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest block" style={{ color: 'var(--invert-muted)' }}>
                    GitHub
                  </span>
                  <span className="text-sm font-medium">github.com/TaherAli4429</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded-[var(--radius-md)] border transition-opacity hover:opacity-85"
              style={{ borderColor: 'var(--invert-border)' }}
            >
              <div className="flex items-center gap-3">
                <LinkedInBrandIcon className="w-4 h-4 text-[var(--accent)]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest block" style={{ color: 'var(--invert-muted)' }}>
                    LinkedIn
                  </span>
                  <span className="text-sm font-medium">taheralitharadara-2321442b9</span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
            </a>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="c-name" className="font-mono text-xs uppercase tracking-wider block mb-2" style={{ color: 'var(--invert-muted)' }}>
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full px-3.5 py-3 rounded-[var(--radius-sm)] border bg-transparent text-sm focus:outline-none"
                  style={{ borderColor: errors.name ? '#EF4444' : 'var(--invert-border)' }}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="c-email" className="font-mono text-xs uppercase tracking-wider block mb-2" style={{ color: 'var(--invert-muted)' }}>
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@domain.com"
                  required
                  className="w-full px-3.5 py-3 rounded-[var(--radius-sm)] border bg-transparent text-sm focus:outline-none"
                  style={{ borderColor: errors.email ? '#EF4444' : 'var(--invert-border)' }}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="font-mono text-xs uppercase tracking-wider block mb-2" style={{ color: 'var(--invert-muted)' }}>
                Subject
              </label>
              <input
                id="c-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Role or project inquiry"
                required
                className="w-full px-3.5 py-3 rounded-[var(--radius-sm)] border bg-transparent text-sm focus:outline-none"
                style={{ borderColor: errors.subject ? '#EF4444' : 'var(--invert-border)' }}
              />
              {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="c-message" className="font-mono text-xs uppercase tracking-wider block mb-2" style={{ color: 'var(--invert-muted)' }}>
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full px-3.5 py-3 rounded-[var(--radius-sm)] border bg-transparent text-sm focus:outline-none resize-y"
                style={{ borderColor: errors.message ? '#EF4444' : 'var(--invert-border)' }}
              />
              {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
            </div>

            {feedback && (
              <p
                role="status"
                className="font-mono text-xs px-3.5 py-2.5 rounded-[var(--radius-sm)] border"
                style={{ borderColor: 'var(--invert-border)' }}
              >
                {feedback}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs" style={{ color: 'var(--invert-muted)' }}>
                {isEmailJsConfigured ? 'Direct delivery via EmailJS' : 'Submits via prefilled email client'}
              </span>

              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[var(--radius-sm)] text-xs font-mono uppercase tracking-wider cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
