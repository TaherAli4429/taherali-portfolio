import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { contactData, emailjsConfig, personalInfo } from '../data/portfolioData';

const Contact = () => {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [statusText, setStatusText] = useState('');
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    permission: true,
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-18%', '24%']);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (status !== 'idle') {
      setStatus('idle');
      setStatusText('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const first = formState.firstName.trim();
    const last = formState.lastName.trim();
    const email = formState.email.trim();
    const msg = formState.message.trim();

    if (!first || !email || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setStatusText(contactData.errorInvalidLabel);
      return;
    }

    setStatus('sending');
    setStatusText('');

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
      setFormState((prev) => ({ ...prev, firstName: '', lastName: '', email: '', message: '' }));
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
      setFormState((prev) => ({ ...prev, firstName: '', lastName: '', email: '', message: '' }));
    } catch {
      setStatus('error');
      setStatusText(contactData.errorFailedLabel);
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#0A0A0A] w-full min-h-[90svh] relative overflow-hidden flex items-end pt-32 pb-0 border-t border-white/10"
    >
      {/* Huge Background Word with Parallax */}
      <motion.div
        style={shouldReduce ? undefined : { y }}
        aria-hidden="true"
        className="absolute top-0 left-0 w-full flex justify-center overflow-hidden pointer-events-none z-0 pt-10 md:pt-8"
      >
        <h2 className="text-[22vw] leading-[0.78] font-black text-white uppercase tracking-tighter select-none">
          {contactData.backgroundWord}
        </h2>
      </motion.div>

      {/* Solid Teal Form Card Overlay (All small copy on solid bg-accent uses text-ink #04110F per spec) */}
      <div className="relative z-10 w-full flex justify-end items-end mt-16 md:mt-24">
        <div className="bg-accent w-full md:w-[86%] lg:w-[76%] px-6 pt-8 pb-24 sm:p-10 md:p-14 text-ink shadow-[-20px_-20px_70px_rgba(4,17,15,0.45)]">
          <div className="mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-ink text-accent-light font-mono text-xs font-bold tracking-[0.2em] uppercase">
              {contactData.eyebrow}
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-10 w-full">
            <div className="flex flex-col md:flex-row gap-10 md:gap-16 w-full">
              <div className="flex-1 flex flex-col gap-8">
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  placeholder={contactData.firstNamePlaceholder}
                  value={formState.firstName}
                  onChange={handleChange}
                  required
                  className="w-full min-h-[44px] bg-transparent border-b-2 border-ink/35 pb-2.5 text-base text-ink font-semibold placeholder:text-ink/65 focus:outline-none focus:border-ink transition-colors rounded-none"
                />
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  placeholder={contactData.lastNamePlaceholder}
                  value={formState.lastName}
                  onChange={handleChange}
                  className="w-full min-h-[44px] bg-transparent border-b-2 border-ink/35 pb-2.5 text-base text-ink font-semibold placeholder:text-ink/65 focus:outline-none focus:border-ink transition-colors rounded-none"
                />
                <input
                  type="email"
                  id="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder={contactData.emailPlaceholder}
                  value={formState.email}
                  onChange={handleChange}
                  required
                  className="w-full min-h-[44px] bg-transparent border-b-2 border-ink/35 pb-2.5 text-base text-ink font-semibold placeholder:text-ink/65 focus:outline-none focus:border-ink transition-colors rounded-none"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <textarea
                  id="message"
                  name="message"
                  placeholder={contactData.messagePlaceholder}
                  value={formState.message}
                  onChange={handleChange}
                  required
                  className="w-full h-full min-h-[140px] bg-transparent border-b-2 border-ink/35 pb-2.5 text-base text-ink font-semibold placeholder:text-ink/65 focus:outline-none focus:border-ink transition-colors resize-none rounded-none"
                />
              </div>
            </div>

            {statusText && (
              <div
                role="status"
                className="px-4 py-3 rounded-xl bg-ink text-white font-mono text-xs font-bold flex items-center gap-2"
              >
                {status === 'success' && (
                  <Check className="w-4 h-4 text-accent-light shrink-0" aria-hidden="true" />
                )}
                <span>{statusText}</span>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-8 items-start md:items-end justify-between pt-2">
              <div className="flex-1 space-y-4 text-sm font-bold text-ink">
                <label
                  htmlFor="permission"
                  className="inline-flex items-start gap-3 cursor-pointer min-h-[44px]"
                >
                  <input
                    type="checkbox"
                    id="permission"
                    name="permission"
                    checked={formState.permission}
                    onChange={handleChange}
                    className="mt-1 w-5 h-5 accent-ink rounded cursor-pointer shrink-0"
                  />
                  <span className="max-w-[300px] leading-snug">{contactData.permissionLabel}</span>
                </label>

                <div className="text-xs font-semibold text-ink/90 leading-relaxed max-w-[440px]">
                  <p className="mb-2">{contactData.responseNote}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{contactData.directPrefix}</span>
                    <a
                      href={`mailto:${personalInfo.emails.primary}`}
                      className="min-h-[44px] inline-flex items-center px-3 rounded-full bg-ink/10 underline font-bold text-ink hover:bg-ink hover:text-white transition-colors"
                    >
                      {personalInfo.emails.primary}
                    </a>
                    <span>{contactData.phonePrefix}</span>
                    <a
                      href={personalInfo.phoneHref}
                      className="min-h-[44px] inline-flex items-center px-3 rounded-full bg-ink/10 underline font-bold text-ink hover:bg-ink hover:text-white transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="min-h-[48px] px-8 py-3.5 rounded-full bg-ink text-white font-bold flex items-center justify-center gap-3 hover:bg-white hover:text-ink transition-all duration-300 group whitespace-nowrap cursor-pointer shadow-lg"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    <span>{contactData.sendingLabel}</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <Check className="w-5 h-5 text-accent-light" aria-hidden="true" />
                    <span>{statusText || contactData.sentLabel}</span>
                  </>
                ) : (
                  <>
                    <span>{contactData.sendLabel}</span>
                    <ArrowRight
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
