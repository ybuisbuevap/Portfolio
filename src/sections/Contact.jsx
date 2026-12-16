import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowRight, Check, Code, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { CropFrame } from '../components/ui/CropFrame.jsx';
import { EMAILJS_CONFIG, PROFILE } from '../data/portfolio.js';

const CHANNELS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, Icon: Mail },
  { label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref, Icon: Phone },
  { label: 'GitHub', value: 'ybuisbuevap', href: PROFILE.links.github, Icon: Github, external: true },
  { label: 'LinkedIn', value: 'devang-singh-', href: PROFILE.links.linkedin, Icon: Linkedin, external: true },
  { label: 'LeetCode', value: 'ybuisbuevap', href: PROFILE.links.leetcode, Icon: Code, external: true },
];

const fieldClass =
  'mt-2 w-full border border-[var(--dark-line)] bg-transparent px-3 py-2.5 text-[15px] text-[var(--dark-ink)] placeholder:text-[var(--dark-ink-3)] transition-colors duration-150 focus:border-[var(--dark-ink)]';
const labelClass = 'font-mono-tech text-[11px] uppercase tracking-wider text-[var(--dark-ink-2)]';

export function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, formRef.current, {
        publicKey: EMAILJS_CONFIG.publicKey,
      });
      setStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-[var(--nav-height)] bg-[var(--dark)] pt-16 pb-24 text-[var(--dark-ink)] sm:pt-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="mb-12 grid gap-6 lg:grid-cols-12">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--dark-ink-2)] lg:col-span-3">
            04 / Contact
          </p>
          <div className="lg:col-span-9">
            <h2 className="font-display max-w-3xl text-[clamp(2rem,5vw,4rem)] font-normal leading-[1] tracking-[-0.01em]">
              Let us talk about what you are building.
            </h2>
            <p className="mt-4 max-w-xl text-base text-[var(--dark-ink-2)]">{PROFILE.location}</p>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <ul className="border-t border-[var(--dark-line)] lg:col-span-5 lg:self-start">
            {CHANNELS.map(({ label, value, href, Icon, external }) => (
              <li key={label} className="flex items-center border-b border-[var(--dark-line)]">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex min-w-0 flex-1 items-center gap-4 py-4 transition-colors duration-150 hover:text-[var(--acc)]"
                >
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
                  <span className="min-w-0">
                    <span className="font-mono-tech block text-[11px] uppercase tracking-wider text-[var(--dark-ink-2)]">
                      {label}
                    </span>
                    <span className="block truncate text-[15px] font-medium">{value}</span>
                  </span>
                </a>
                {label === 'Email' && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? 'Email copied' : 'Copy email address'}
                    className="ml-2 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--dark-line)] transition-colors duration-150 hover:border-[var(--dark-ink)]"
                  >
                    {copied ? (
                      <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <CropFrame dark className="border border-[var(--dark-line)] p-6 sm:p-8 lg:col-span-7">
            <form ref={formRef} onSubmit={handleSubmit} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Name
                  </label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={fieldClass} />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className={labelClass}>
                  Subject
                </label>
                <input id="subject" name="subject" type="text" required placeholder="Internship opportunity or collaboration" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea id="message" name="message" required rows={5} placeholder="Tell me what you are building." className={`${fieldClass} resize-y`} />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex h-11 items-center gap-2 bg-[var(--dark-ink)] px-5 text-sm font-semibold text-[var(--dark)] transition-colors duration-150 hover:bg-[var(--acc)] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending' : 'Send message'}
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <p role="status" aria-live="polite" className="text-sm">
                  {status === 'success' && (
                    <span className="text-[var(--dark-ink)]">Message sent. Thanks for reaching out, I will reply soon.</span>
                  )}
                  {status === 'error' && (
                    <span className="text-[var(--acc)]">
                      Sending failed. Please email me directly at {PROFILE.email}.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </CropFrame>
        </div>
      </div>
    </section>
  );
}