import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, Mail, Phone } from 'lucide-react';
import { GitHubBrandIcon, LinkedInBrandIcon } from './BrandIcons';
import { EMAILJS_CONFIG, personalInfo, socialLinks } from '../data/portfolioData';
import Marquee from '../animations/Marquee';
import Magnetic from '../animations/Magnetic';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | draft_opened | error
  const [feedback, setFeedback] = useState('');
  const [toastOpen, setToastOpen] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const isEmailJsConfigured = Boolean(
    EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && EMAILJS_CONFIG.publicKey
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
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!formData.subject.trim()) next.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 8) next.message = 'Message must be at least 8 characters.';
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
      setFeedback(`Prepared a prefilled email draft for ${personalInfo.email}.`);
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
      setFeedback(`Could not send via EmailJS. Please email ${personalInfo.email} directly.`);
    }
  };

  const marqueePhrase = [
    { id: 'm1', text: "Let's build something together" },
    { id: 'm2', text: "Let's build something together" },
    { id: 'm3', text: "Let's build something together" },
  ];

  return (
    <section
      id="contact"
      className="relative bg-[#0A0A0A] text-white pt-20 pb-24 md:pb-32 overflow-hidden border-t border-white/10"
    >
      {/* Copy Email Toast */}
      <AnimatePresence>
        {toastOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            className="fixed bottom-6 right-6 z-[900] px-4 py-2.5 rounded-full bg-[#8E6FCE] text-white font-mono text-xs font-bold flex items-center gap-2 shadow-xl"
          >
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copied {personalInfo.email}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Giant Marquee Banner */}
      <div className="border-y border-white/10 py-6 mb-16">
        <Marquee
          items={marqueePhrase}
          direction="left"
          renderItem={(item) => (
            <span className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight uppercase text-white/90 pr-8 inline-flex items-center gap-8">
              <span>{item.text}</span>
              <span className="text-[#8E6FCE]">·</span>
            </span>
          )}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Channels & Copy Email */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#8E6FCE] block mb-3">
                Get In Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
                Available for Flutter &amp; Backend Engineering roles.
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                Based in {personalInfo.location}. Reach me via email, phone, or connect directly on GitHub and LinkedIn.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-wipe inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0A0A0A] text-xs font-bold hover:bg-[#8E6FCE] hover:text-white transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </button>
              </Magnetic>

              <a
                href={socialLinks.email}
                className="btn-wipe inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-white text-xs font-mono hover:border-[#8E6FCE] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#8E6FCE]" aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </a>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={personalInfo.phoneHref}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#8E6FCE] transition-colors group"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium">
                  <Phone className="w-4 h-4 text-[#8E6FCE]" aria-hidden="true" />
                  {personalInfo.phone}
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#8E6FCE] transition-colors group"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium">
                  <GitHubBrandIcon className="w-4 h-4 text-[#8E6FCE]" />
                  github.com/TaherAli4429
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#121216] border border-white/10 hover:border-[#8E6FCE] transition-colors group"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium">
                  <LinkedInBrandIcon className="w-4 h-4 text-[#8E6FCE]" />
                  linkedin.com/in/taheralitharadara-2321442b9
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Form with Animated Focus States & Success State */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-[var(--radius-lg)] bg-[#121216] border border-white/12 p-6 sm:p-10 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { id: 'c-name', name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { id: 'c-email', name: 'email', label: 'Email', type: 'email', placeholder: 'you@domain.com' },
              ].map((field) => (
                <div key={field.id} className="relative">
                  <label htmlFor={field.id} className="font-mono text-xs uppercase tracking-wider text-white/60 block mb-2">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.name}
                    type={field.type}
                    value={formData[field.name]}
                    onChange={handleChange}
                    onFocus={() => setFocusedField(field.name)}
                    onBlur={() => setFocusedField('')}
                    placeholder={field.placeholder}
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none"
                  />
                  <motion.span
                    aria-hidden="true"
                    animate={{ scaleX: focusedField === field.name ? 1 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="block h-[2px] bg-[#8E6FCE] origin-left -mt-[1px]"
                  />
                  {errors[field.name] && <p className="mt-1.5 text-xs text-red-400">{errors[field.name]}</p>}
                </div>
              ))}
            </div>

            <div className="relative">
              <label htmlFor="c-subject" className="font-mono text-xs uppercase tracking-wider text-white/60 block mb-2">
                Subject
              </label>
              <input
                id="c-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                onFocus={() => setFocusedField('subject')}
                onBlur={() => setFocusedField('')}
                placeholder="Role or project inquiry"
                required
                className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none"
              />
              <motion.span
                aria-hidden="true"
                animate={{ scaleX: focusedField === 'subject' ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                className="block h-[2px] bg-[#8E6FCE] origin-left -mt-[1px]"
              />
              {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
            </div>

            <div className="relative">
              <label htmlFor="c-message" className="font-mono text-xs uppercase tracking-wider text-white/60 block mb-2">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField('')}
                placeholder="Write your message..."
                required
                className="w-full bg-transparent border-b border-white/20 pb-3 text-sm text-white placeholder-white/30 focus:outline-none resize-y"
              />
              <motion.span
                aria-hidden="true"
                animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                transition={{ duration: 0.25 }}
                className="block h-[2px] bg-[#8E6FCE] origin-left -mt-[1px]"
              />
              {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
            </div>

            {feedback && (
              <div
                role="status"
                className={`p-3.5 rounded-xl border font-mono text-xs flex items-center gap-2 ${
                  status === 'sent'
                    ? 'bg-emerald-500/10 border-emerald-400/40 text-emerald-300'
                    : status === 'draft_opened'
                    ? 'bg-[#8E6FCE]/15 border-[#8E6FCE]/50 text-[#DFD2FF]'
                    : 'bg-red-500/10 border-red-400/40 text-red-300'
                }`}
              >
                {status === 'sent' && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-xs text-white/50">
                {isEmailJsConfigured ? 'EmailJS direct delivery enabled' : 'Opens prefilled email client'}
              </span>

              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-wipe inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#8E6FCE] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#7A59BD] transition-colors cursor-pointer"
                >
                  <span>{status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent' : 'Send Message'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
