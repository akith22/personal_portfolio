import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import GeometricDivider from './GeometricDivider';
import { personalInfo } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (data.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }

    if (!data.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch(personalInfo.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setValues(initialValues);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const mailtoFallbackHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    values.message
      ? `${values.message}\n\n— ${values.name} (${values.email})`
      : 'Hello Akith,'
  )}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact"
      className="w-full bg-[#D7D7D7] py-24 sm:py-28 lg:py-32 text-[#000000]"
    >
      <div className="editorial-container">
        <SectionHeading title="CONTACT" tone="light" />

        <p className="contact-reveal font-body mx-auto mt-10 max-w-[600px] text-center text-[15px] sm:text-[16px] leading-[1.8] text-[#1A1A1A]">
          For software engineering roles, project collaborations, or technical inquiries,
          send a message below or reach out directly by email.
        </p>

        {/* Subtle Direct Contact Metadata */}
        <div className="contact-reveal mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-[13px] font-mono-tech text-[#1A1A1A]">
          <a
            href={`mailto:${personalInfo.email}`}
            className="underline decoration-[#686868] underline-offset-4 transition-colors hover:decoration-[#000000]"
          >
            {personalInfo.email}
          </a>
          <span aria-hidden="true" className="text-[#686868]">
            /
          </span>
          <a
            href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
            className="transition-opacity hover:opacity-70"
          >
            {personalInfo.phone}
          </a>
          <span aria-hidden="true" className="text-[#686868]">
            /
          </span>
          <span className="text-[#686868]">{personalInfo.location}</span>
        </div>

        <GeometricDivider tone="light" className="contact-reveal my-12 sm:my-14" />

        {/* Centered Minimalist L-Border Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto max-w-[560px] space-y-8"
        >
          {/* Name */}
          <div className="contact-reveal">
            <label
              htmlFor="contact-name"
              className="font-display mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]"
            >
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Enter your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className="editorial-input"
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="font-mono-tech mt-2 mb-0 text-xs text-[#000000]"
              >
                — {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="contact-reveal">
            <label
              htmlFor="contact-email"
              className="font-display mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]"
            >
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              placeholder="Enter your email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className="editorial-input"
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="font-mono-tech mt-2 mb-0 text-xs text-[#000000]"
              >
                — {errors.email}
              </p>
            )}
          </div>

          {/* Subject */}
          <div className="contact-reveal">
            <label
              htmlFor="contact-subject"
              className="font-display mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]"
            >
              Subject *
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              className="editorial-input"
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                role="alert"
                className="font-mono-tech mt-2 mb-0 text-xs text-[#000000]"
              >
                — {errors.subject}
              </p>
            )}
          </div>

          {/* Message */}
          <div className="contact-reveal">
            <label
              htmlFor="contact-message"
              className="font-display mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]"
            >
              Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              placeholder="Write your message"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className="editorial-input resize-y min-h-[130px]"
            />
            {errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="font-mono-tech mt-2 mb-0 text-xs text-[#000000]"
              >
                — {errors.message}
              </p>
            )}
          </div>

          {/* Status Feedback Banners (Strict Monochrome) */}
          {status === 'success' && (
            <div
              role="status"
              className="border-l-4 border-[#000000] bg-[#E5E5E5] px-5 py-4 text-sm text-[#000000]"
            >
              <p className="font-display m-0 text-xs font-bold uppercase tracking-[0.18em]">
                Message Delivered
              </p>
              <p className="font-body mt-1 mb-0 text-[14px] text-[#1A1A1A]">
                Thank you for reaching out. I will respond as soon as possible.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="border-l-4 border-[#000000] bg-[#E5E5E5] px-5 py-4 text-sm text-[#000000]"
            >
              <p className="font-display m-0 text-xs font-bold uppercase tracking-[0.18em]">
                Unable to Send Automatically
              </p>
              <p className="font-body mt-1 mb-0 text-[14px] text-[#1A1A1A]">
                The form service could not be reached right now. You can{' '}
                <a
                  href={mailtoFallbackHref}
                  className="font-semibold underline underline-offset-4"
                >
                  open your email client directly
                </a>{' '}
                to send this message to {personalInfo.email}.
              </p>
            </div>
          )}

          {/* Minimalist | SUBMIT | Button */}
          <div className="contact-reveal pt-4 text-center">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="flanked-action flanked-action-light disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? (
                <>
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                  <span>Sending</span>
                </>
              ) : (
                <span>Submit</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
