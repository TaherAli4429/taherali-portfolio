import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  contactContent,
  emailjsConfig,
  personalInfo,
  socialLinks,
} from '../data/portfolioData';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';
import { SectionHeader, SpotlightCard, MagneticWrapper } from './MotionPrimitives';
import { EASE_EDITORIAL } from '../constants/motion';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const shouldReduce = useReducedMotion();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | draft_opened | error
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ['-12%', '16%']);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = 'Please enter a brief message (at least 8 characters).';
    }
    return nextErrors;
  };

  const isEmailJsConfigured = Boolean(
    emailjsConfig.serviceId &&
      emailjsConfig.templateId &&
      emailjsConfig.publicKey &&
      !emailjsConfig.serviceId.startsWith('YOUR_')
  );

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMsg('Please fix the highlighted fields before continuing.');
      return;
    }

    setStatus('sending');
    setFeedbackMsg('');

    if (!isEmailJsConfigured) {
      const mailtoUrl = buildMailtoHref();
      window.location.href = mailtoUrl;
      setStatus('draft_opened');
      setFeedbackMsg(
        `Prepared an email draft for ${personalInfo.email} in your mail app. Direct form delivery is not configured yet, so please send via your email client or copy the address directly.`
      );
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          to_name: personalInfo.name,
        },
        emailjsConfig.publicKey
      );
      setStatus('sent');
      setFeedbackMsg('Your message has been delivered successfully. Thank you for reaching out!');
      setFormData(INITIAL_FORM);
    } catch (err) {
      console.error('Contact form delivery failed:', err);
      setStatus('error');
      setFeedbackMsg(
        `Could not deliver automatically right now. Please email ${personalInfo.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-5 sm:px-8 md:px-12 bg-[#08090B] bg-architectural-grid overflow-hidden"
    >
      <div className="section-divider absolute top-0 left-0" />

      {/* Oversized Parallax Background Watermark */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { y: backdropY }}
        className="pointer-events-none absolute top-10 inset-x-0 flex justify-center overflow-hidden select-none z-0"
      >
        <span className="font-display text-[17vw] leading-none font-bold uppercase tracking-tighter text-white/[0.025] whitespace-nowrap">
          CONNECT
        </span>
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          badge={contactContent.badge}
          title="Let's build"
          highlight="together."
          subtitle={contactContent.invitation}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <SpotlightCard accent="violet" className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8FF2E]/10 border border-[#C8FF2E]/30 text-xs font-mono text-[#C8FF2E] mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#C8FF2E] animate-pulse" />
                  <span>Available for Opportunities</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  Direct Contact Details
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-8">
                  {contactContent.responseNote} Reach out via email, phone, or connect on GitHub and LinkedIn.
                </p>

                <div className="space-y-4">
                  {/* Email */}
                  <div className="p-4 rounded-2xl bg-[#111318] border border-white/[0.08] flex items-center justify-between gap-3">
                    <a
                      href={socialLinks.email}
                      className="flex items-center gap-3.5 min-w-0 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#C8FF2E]/10 border border-[#C8FF2E]/25 text-[#C8FF2E] flex items-center justify-center shrink-0">
                        <MailIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                          Email
                        </span>
                        <span className="block text-sm font-medium text-white group-hover:text-[#C8FF2E] transition-colors truncate">
                          {personalInfo.email}
                        </span>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-[#A1A1AA] hover:text-white hover:border-[#C8FF2E]/50 transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <CheckIcon className="w-3.5 h-3.5 text-[#C8FF2E]" />
                          <span className="text-[#C8FF2E]">Copied</span>
                        </>
                      ) : (
                        <>
                          <CopyIcon className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <a
                    href={personalInfo.phoneHref}
                    className="p-4 rounded-2xl bg-[#111318] border border-white/[0.08] flex items-center gap-3.5 hover:border-[#8B5CF6]/40 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#C4B5FD] flex items-center justify-center shrink-0">
                      <PhoneIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                        Phone
                      </span>
                      <span className="block text-sm font-medium text-white group-hover:text-[#C4B5FD] transition-colors">
                        {personalInfo.phone}
                      </span>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="p-4 rounded-2xl bg-[#111318] border border-white/[0.08] flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-white/80 flex items-center justify-center shrink-0">
                      <MapPinIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A1A1AA]">
                        Location
                      </span>
                      <span className="block text-sm font-medium text-white">
                        {personalInfo.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Social Profiles */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap gap-3">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#111318] border border-white/[0.09] text-sm font-medium text-white hover:border-[#C8FF2E]/50 hover:text-[#C8FF2E] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 opacity-70" />
                </a>

                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#111318] border border-white/[0.09] text-sm font-medium text-white hover:border-[#8B5CF6]/60 hover:text-[#C4B5FD] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="w-4 h-4" />
                    LinkedIn
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 opacity-70" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <SpotlightCard accent="lime" className="p-6 sm:p-8 md:p-10 h-full">
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 h-full justify-between">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-widest text-[#A1A1AA] mb-2"
                      >
                        Name <span className="text-[#C8FF2E]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className={`w-full px-4 py-3.5 rounded-xl bg-[#111318] border text-sm text-white placeholder-white/30 focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-red-400/70 focus:border-red-400'
                            : 'border-white/10 focus:border-[#C8FF2E]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-widest text-[#A1A1AA] mb-2"
                      >
                        Email <span className="text-[#C8FF2E]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        required
                        className={`w-full px-4 py-3.5 rounded-xl bg-[#111318] border text-sm text-white placeholder-white/30 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-red-400/70 focus:border-red-400'
                            : 'border-white/10 focus:border-[#C8FF2E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-xs uppercase tracking-widest text-[#A1A1AA] mb-2"
                    >
                      Subject <span className="text-[#C8FF2E]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Role opportunity, Flutter project, or engineering inquiry"
                      required
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#111318] border text-sm text-white placeholder-white/30 focus:outline-none transition-colors ${
                        errors.subject
                          ? 'border-red-400/70 focus:border-red-400'
                          : 'border-white/10 focus:border-[#C8FF2E]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-widest text-[#A1A1AA] mb-2"
                    >
                      Message <span className="text-[#C8FF2E]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about your project, team, or role..."
                      required
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#111318] border text-sm text-white placeholder-white/30 focus:outline-none transition-colors resize-y ${
                        errors.message
                          ? 'border-red-400/70 focus:border-red-400'
                          : 'border-white/10 focus:border-[#C8FF2E]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>
                </div>

                {/* Status Feedback Banner */}
                {feedbackMsg && (
                  <div
                    role="status"
                    className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                      status === 'sent'
                        ? 'bg-[#C8FF2E]/10 border-[#C8FF2E]/40 text-[#C8FF2E]'
                        : status === 'draft_opened'
                        ? 'bg-[#8B5CF6]/15 border-[#8B5CF6]/40 text-[#E9D5FF]'
                        : 'bg-red-500/10 border-red-400/40 text-red-300'
                    }`}
                  >
                    {feedbackMsg}
                  </div>
                )}

                {/* Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs font-mono text-[#A1A1AA]">
                    {isEmailJsConfigured
                      ? 'Direct inbox delivery enabled via EmailJS.'
                      : 'Opens a prefilled draft in your email client.'}
                  </p>

                  <MagneticWrapper>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className={`inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
                        status === 'sending'
                          ? 'bg-white/10 text-white/50 cursor-not-allowed'
                          : 'bg-[#C8FF2E] text-[#08090B] hover:bg-[#d6ff5e] shadow-[0_0_28px_rgba(200,255,46,0.2)]'
                      }`}
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-[#08090B]/30 border-t-[#08090B] animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : status === 'sent' ? (
                        <>
                          <CheckIcon className="w-4 h-4" />
                          <span>Sent Successfully</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRightIcon className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </MagneticWrapper>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
