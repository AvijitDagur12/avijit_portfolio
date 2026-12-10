import React, { useState, useEffect, useCallback, useId } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Send,
  MapPin,
  ArrowUpRight,
  Loader2,
  X,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Phone,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { CONTACT_CONFIG, isGoogleSheetsConfigured } from '../config/contactConfig';
import { submitToGoogleSheets, validateContactForm } from '../services/contactService';

interface FormState {
  fullName: string;
  email: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormState, boolean>>({
    fullName: false,
    email: false,
    message: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullNameId = useId();
  const emailId = useId();
  const messageId = useId();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSuccessOpen) {
        setIsSuccessOpen(false);
      }
    },
    [isSuccessOpen]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validation = validateContactForm(formData);
    setErrors(validation.errors);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const nextFormData = { ...formData, [name]: value };
    setFormData(nextFormData);

    if (touched[name as keyof FormState]) {
      const validation = validateContactForm(nextFormData);
      setErrors(validation.errors);
    }

    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      message: true,
    });

    const validation = validateContactForm(formData);
    setErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitToGoogleSheets(formData);

      setIsSuccessOpen(true);

      setFormData({
        fullName: '',
        email: '',
        message: '',
      });
      setTouched({
        fullName: false,
        email: false,
        message: false,
      });
      setErrors({});
    } catch (err: unknown) {
      if (err instanceof Error) {
        setSubmitError(err.message);
      } else {
        setSubmitError(
          'Unable to transmit message. Please check your network connection and try again.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isConfigured = isGoogleSheetsConfigured();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 relative border-t border-surface-border transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 border-b border-surface-border gap-4 mb-12"
        >
          <div>
            <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>06 // Dispatch & Contact</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.06]">
              Let&apos;s Connect{' '}
              <span className="italic font-semibold text-gold-gradient">
                &amp; Build.
              </span>
            </h2>
          </div>

          <span className="self-start sm:self-auto inline-flex items-center space-x-2 font-mono text-[11px] uppercase tracking-[0.16em] px-3 py-1.5 bg-surface-elevated border border-surface-border text-text-secondary">
            <span className="w-2 h-2 bg-emerald-500 animate-pulse inline-block" />
            <span>Open for Work &amp; Collaboration</span>
          </span>
        </motion.div>

        {/* Main 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LEFT COLUMN: Direct Coordinates & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Have a software project, an internship or engineering opening, or an idea worth building together? Reach out directly or send a message through the form.
              </p>

              {/* Coordinates Table */}
              <div className="bg-surface-elevated border border-surface-border divide-y divide-surface-border">
                {/* Email */}
                <div className="p-5 flex items-center justify-between gap-4 hover:bg-surface/60 transition-colors">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mb-1 flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-primary" />
                      <span>Direct Email</span>
                    </div>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="font-mono text-sm sm:text-base font-semibold text-text-primary hover:text-primary transition-colors truncate block"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2.5 border border-surface-border hover:border-primary bg-surface text-text-secondary hover:text-primary transition-colors shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                    title="Copy email address"
                    aria-label="Copy email address to clipboard"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-primary" />
                      <span>Location</span>
                    </div>
                    <div className="text-sm font-semibold text-text-primary">
                      {CONTACT_CONFIG.location}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-text-muted border border-surface-border bg-surface px-2.5 py-1">
                    {CONTACT_CONFIG.timezone}
                  </span>
                </div>

                {/* Direct Phone */}
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mb-1 flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-primary" />
                      <span>Direct Contact</span>
                    </div>
                    <a
                      href={`tel:${CONTACT_CONFIG.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-sm font-semibold text-text-primary hover:text-primary transition-colors"
                    >
                      {CONTACT_CONFIG.phone}
                    </a>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                    Voice / SMS
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted mb-3">
                Network Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CONTACT_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-surface-border hover:border-primary bg-surface-elevated hover:bg-surface transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5">
                    <GithubIcon className="w-4 h-4 text-primary" />
                    <span className="font-mono text-xs font-semibold text-text-primary uppercase tracking-wider">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href={CONTACT_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border border-surface-border hover:border-primary bg-surface-elevated hover:bg-surface transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5">
                    <LinkedinIcon className="w-4 h-4 text-primary" />
                    <span className="font-mono text-xs font-semibold text-text-primary uppercase tracking-wider">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Editorial Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-surface-elevated border border-surface-border p-6 sm:p-10 relative">
              <span className="absolute top-0 left-0 w-20 h-[2px] bg-primary" />

              {/* Form Header */}
              <div className="flex items-center justify-between pb-6 mb-8 border-b border-surface-border">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.22em] font-bold text-text-primary flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>Send a Message</span>
                  </h3>
                  <p className="mt-1 text-xs text-text-muted">
                    Direct message channel recorded securely in Google Sheets.
                  </p>
                </div>

                <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-primary border border-primary/30 bg-primary/10 px-2.5 py-1">
                  Encrypted TLS
                </span>
              </div>

              {/* Unconfigured Notice */}
              {!isConfigured && (
                <div className="mb-6 p-4 border border-primary/40 bg-primary/5 text-xs font-mono text-text-secondary">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold uppercase tracking-wider text-primary">
                        Google Sheets Endpoint Pending Deployment
                      </p>
                      <p className="font-sans text-xs text-text-secondary leading-relaxed">
                        Deploy <code className="font-mono bg-surface px-1 py-0.5">google-apps-script/Code.gs</code> as a Web App and configure <code className="font-mono bg-surface px-1 py-0.5">VITE_GOOGLE_SHEETS_SCRIPT_URL</code> in <code className="font-mono bg-surface px-1 py-0.5">.env</code>.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submission Error */}
              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 border border-red-500/60 bg-red-500/10 text-xs font-mono text-red-500 flex items-start gap-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold uppercase tracking-wider">Transmission Error</p>
                    <p className="font-sans text-xs leading-relaxed text-text-primary">
                      {submitError}
                    </p>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={fullNameId}
                      className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-primary"
                    >
                      Full Name <span className="text-primary">*</span>
                    </label>
                    <span className="font-mono text-[10px] text-text-muted">01</span>
                  </div>

                  <input
                    type="text"
                    id={fullNameId}
                    name="fullName"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={() => handleBlur('fullName')}
                    disabled={isSubmitting}
                    placeholder="Enter your name"
                    aria-invalid={touched.fullName && !!errors.fullName}
                    aria-describedby={errors.fullName ? `${fullNameId}-error` : undefined}
                    className={`w-full px-4 py-3 bg-surface text-text-primary placeholder:text-text-muted text-sm border ${
                      touched.fullName && errors.fullName
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-surface-border focus:border-primary'
                    } focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />

                  {touched.fullName && errors.fullName && (
                    <p
                      id={`${fullNameId}-error`}
                      className="font-mono text-xs text-red-500 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={emailId}
                      className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-primary"
                    >
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <span className="font-mono text-[10px] text-text-muted">02</span>
                  </div>

                  <input
                    type="email"
                    id={emailId}
                    name="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    disabled={isSubmitting}
                    placeholder="you@example.com"
                    aria-invalid={touched.email && !!errors.email}
                    aria-describedby={errors.email ? `${emailId}-error` : undefined}
                    className={`w-full px-4 py-3 bg-surface text-text-primary placeholder:text-text-muted text-sm border ${
                      touched.email && errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-surface-border focus:border-primary'
                    } focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />

                  {touched.email && errors.email && (
                    <p
                      id={`${emailId}-error`}
                      className="font-mono text-xs text-red-500 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={messageId}
                      className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-primary"
                    >
                      Message <span className="text-primary">*</span>
                    </label>
                    <span className="font-mono text-[10px] text-text-muted">03</span>
                  </div>

                  <textarea
                    id={messageId}
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    disabled={isSubmitting}
                    placeholder="Share your project scope, opportunity, or question..."
                    aria-invalid={touched.message && !!errors.message}
                    aria-describedby={errors.message ? `${messageId}-error` : undefined}
                    className={`w-full px-4 py-3 bg-surface text-text-primary placeholder:text-text-muted text-sm border ${
                      touched.message && errors.message
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-surface-border focus:border-primary'
                    } focus:outline-none resize-y transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />

                  {touched.message && errors.message && (
                    <p
                      id={`${messageId}-error`}
                      className="font-mono text-xs text-red-500 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-primary text-primary-foreground border border-primary font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3 hover:shadow-glow-gold disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-surface-border text-[11px] font-mono text-text-muted">
                  <span>* All fields required</span>
                  <span>Direct Google Sheets Log</span>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* SUCCESS CONFIRMATION MODAL */}
      {isSuccessOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg bg-surface-elevated text-text-primary border border-primary p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsSuccessOpen(false)}
              className="absolute top-4 right-4 p-2 text-text-muted hover:text-primary border border-surface-border hover:border-primary transition-colors focus:outline-none"
              aria-label="Close success popup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 border border-emerald-500/60 bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-500 block font-bold">
                  Transmission Confirmed
                </span>
                <span className="font-mono text-xs text-text-muted">
                  Saved to Google Sheets
                </span>
              </div>
            </div>

            <h3
              id="success-popup-title"
              className="font-display text-2xl sm:text-3xl font-bold text-text-primary"
            >
              Message Sent Successfully!
            </h3>

            <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed border-l-2 border-primary pl-4 py-1">
              Thank you for reaching out. Your message has been received, and I will respond as soon as possible.
            </p>

            <div className="mt-8 pt-5 border-t border-surface-border flex items-center justify-between">
              <span className="font-mono text-[11px] text-text-muted">
                STATUS // 200 OK
              </span>
              <button
                type="button"
                onClick={() => setIsSuccessOpen(false)}
                className="px-6 py-2.5 bg-primary text-primary-foreground border border-primary font-mono text-xs font-bold uppercase tracking-[0.16em] hover:shadow-glow-gold transition-all"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
