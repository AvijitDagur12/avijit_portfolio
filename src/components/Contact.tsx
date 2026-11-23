import React, { useState, useEffect, useCallback, useId } from 'react';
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
  Phone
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

  // Escape key listener for closing the success modal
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
      // Fallback if clipboard API is restricted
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

    // If already touched, validate live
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

    // Mark all fields touched
    setTouched({
      fullName: true,
      email: true,
      message: true,
    });

    // Validate all fields
    const validation = validateContactForm(formData);
    setErrors(validation.errors);

    if (!validation.isValid) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitToGoogleSheets(formData);

      // Submission confirmed successful!
      setIsSuccessOpen(true);

      // Clear the form only after confirmed success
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
      // Preserve form data on error so user doesn't lose inputs
      if (err instanceof Error) {
        setSubmitError(err.message);
      } else {
        setSubmitError('Unable to transmit message. Please check your network connection and try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isConfigured = isGoogleSheetsConfigured();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 relative bg-white dark:bg-black text-black dark:text-white border-t border-black/10 dark:border-white/10 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TOP EDITORIAL METADATA STRIP */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-black/15 dark:border-white/15 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              [ 04 // DISPATCH & CONTACT ]
            </span>
            <span className="w-1.5 h-1.5 bg-amber-500 inline-block" />
          </div>

          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center space-x-2 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 text-neutral-800 dark:text-neutral-200">
              <span className="w-2 h-2 bg-amber-500 animate-pulse inline-block" />
              <span>STATUS: OPEN FOR WORK & COLLABORATION</span>
            </span>
          </div>
        </div>

        {/* MAIN EDITORIAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12">

          {/* LEFT COLUMN: Editorial Narrative, Direct Contacts & Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              {/* Creative Display Headline */}
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.05] text-black dark:text-white">
                Let's Connect <br />
                <span className="italic font-light text-neutral-600 dark:text-neutral-300">
                  & Build.
                </span>
              </h2>

              <p className="mt-6 text-base text-neutral-700 dark:text-neutral-300 font-sans leading-relaxed max-w-md">
                Have an ambitious software project, an engineering opening, or an innovative idea ready to be executed? Reach out directly or dispatch a structured message below.
              </p>

              {/* High-Contrast Coordinates Block */}
              <div className="mt-10 border border-black/15 dark:border-white/15 divide-y divide-black/15 dark:divide-white/15">
                {/* Email Item */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-4 group hover:bg-neutral-50 dark:hover:bg-neutral-950 transition-colors">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                      <Mail className="w-3 h-3 text-neutral-700 dark:text-neutral-300" />
                      <span>Direct Electronic Mail</span>
                    </div>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="font-mono text-sm sm:text-base font-semibold text-black dark:text-white hover:underline truncate block"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2.5 border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white bg-transparent hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all text-xs font-mono shrink-0 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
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

                {/* Location Item */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-neutral-700 dark:text-neutral-300" />
                      <span>Base Coordinates</span>
                    </div>
                    <div className="font-sans text-sm font-semibold text-black dark:text-white">
                      {CONTACT_CONFIG.location}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 border border-black/10 dark:border-white/10 px-2 py-0.5">
                    {CONTACT_CONFIG.timezone}
                  </span>
                </div>

                {/* Phone Item */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-1 flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-neutral-700 dark:text-neutral-300" />
                      <span>Direct Contact</span>
                    </div>
                    <a
                      href={`tel:${CONTACT_CONFIG.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-sm font-semibold text-black dark:text-white hover:underline"
                    >
                      {CONTACT_CONFIG.phone}
                    </a>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    VOICE / SMS
                  </span>
                </div>
              </div>
            </div>

            {/* Social Channels Strip */}
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
                [ VERIFIED NETWORK PROFILES ]
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={CONTACT_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 border border-black/15 dark:border-white/15 hover:border-black dark:hover:border-white hover:bg-neutral-50 dark:hover:bg-neutral-950 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5">
                    <GithubIcon className="w-4 h-4 text-black dark:text-white" />
                    <span className="font-mono text-xs font-bold text-black dark:text-white uppercase tracking-wider">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={CONTACT_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 border border-black/15 dark:border-white/15 hover:border-black dark:hover:border-white hover:bg-neutral-50 dark:hover:bg-neutral-950 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2.5">
                    <LinkedinIcon className="w-4 h-4 text-black dark:text-white" />
                    <span className="font-mono text-xs font-bold text-black dark:text-white uppercase tracking-wider">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The High-Contrast Editorial Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-black/20 dark:border-white/20 bg-white dark:bg-black p-6 sm:p-10 relative">

              {/* Form Header Box */}
              <div className="flex items-center justify-between pb-6 mb-8 border-b border-black/15 dark:border-white/15">
                <div>
                  <h3 className="font-mono text-sm uppercase tracking-[0.2em] font-bold text-black dark:text-white flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>TRANSMISSION FORM</span>
                  </h3>
                  <p className="mt-1 font-sans text-xs text-neutral-500 dark:text-neutral-400">
                    Direct message channel recorded securely in Google Sheets.
                  </p>
                </div>

                <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400 border border-black/15 dark:border-white/15 px-2 py-1">
                  SECURE SSL
                </span>
              </div>

              {/* Unconfigured Helper Notice (Editorial / Informative) */}
              {!isConfigured && (
                <div className="mb-6 p-4 border border-amber-500/40 bg-amber-500/5 text-xs font-mono text-neutral-800 dark:text-neutral-200">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Google Sheets Endpoint Pending Deployment
                      </p>
                      <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        To store submissions into your Google Sheet, deploy the script in <code className="font-mono text-[11px] bg-black/10 dark:bg-white/10 px-1 py-0.5">google-apps-script/Code.gs</code> as a Web App and add your URL to <code className="font-mono text-[11px] bg-black/10 dark:bg-white/10 px-1 py-0.5">.env</code> as <code className="font-mono text-[11px] bg-black/10 dark:bg-white/10 px-1 py-0.5">VITE_GOOGLE_SHEETS_SCRIPT_URL</code>.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Notice (if submission fails) */}
              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 border border-red-500 bg-red-500/10 text-xs font-mono text-red-600 dark:text-red-400 flex items-start gap-3"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-bold uppercase tracking-wider">Transmission Error</p>
                    <p className="font-sans text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {submitError}
                    </p>
                  </div>
                </div>
              )}

              {/* Contact Form Element */}
              <form onSubmit={handleSubmit} noValidate className="space-y-6">

                {/* Field 1: Full Name */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={fullNameId}
                      className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <span className="font-mono text-[10px] text-neutral-500">
                      [FIELD // 01]
                    </span>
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
                    placeholder="e.g. Jane Doe"
                    aria-invalid={touched.fullName && !!errors.fullName}
                    aria-describedby={errors.fullName ? `${fullNameId}-error` : undefined}
                    className={`w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-black dark:text-white font-sans text-sm border ${
                      touched.fullName && errors.fullName
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-black/20 dark:border-white/20 focus:border-black dark:focus:border-white'
                    } focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />

                  {touched.fullName && errors.fullName && (
                    <p
                      id={`${fullNameId}-error`}
                      className="font-mono text-xs text-red-500 flex items-center gap-1.5 pt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Field 2: Email Address */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={emailId}
                      className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <span className="font-mono text-[10px] text-neutral-500">
                      [FIELD // 02]
                    </span>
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
                    placeholder="e.g. jane@company.com"
                    aria-invalid={touched.email && !!errors.email}
                    aria-describedby={errors.email ? `${emailId}-error` : undefined}
                    className={`w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-black dark:text-white font-sans text-sm border ${
                      touched.email && errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-black/20 dark:border-white/20 focus:border-black dark:focus:border-white'
                    } focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />

                  {touched.email && errors.email && (
                    <p
                      id={`${emailId}-error`}
                      className="font-mono text-xs text-red-500 flex items-center gap-1.5 pt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Field 3: Message */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={messageId}
                      className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <span className="font-mono text-[10px] text-neutral-500">
                      [FIELD // 03]
                    </span>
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
                    placeholder="Describe your initiative, engineering project, scope, or collaboration..."
                    aria-invalid={touched.message && !!errors.message}
                    aria-describedby={errors.message ? `${messageId}-error` : undefined}
                    className={`w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-black dark:text-white font-sans text-sm border ${
                      touched.message && errors.message
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-black/20 dark:border-white/20 focus:border-black dark:focus:border-white'
                    } focus:outline-none resize-y transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />

                  {touched.message && errors.message && (
                    <p
                      id={`${messageId}-error`}
                      className="font-mono text-xs text-red-500 flex items-center gap-1.5 pt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Message Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 border border-black dark:border-white font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white dark:focus:ring-offset-black"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-inherit" />
                        <span>TRANSMITTING MESSAGE...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT MESSAGE</span>
                        <Send className="w-4 h-4 text-inherit" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10 text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                  <span>* ALL FIELDS MANDATORY</span>
                  <span>ENCRYPTED IN TRANSIT</span>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>

      {/* SUCCESS CONFIRMATION MODAL (POPUP) */}
      {isSuccessOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
        >
          {/* Modal Container: Sharp Rectangular geometry (zero border radius) */}
          <div className="w-full max-w-lg bg-white dark:bg-black text-black dark:text-white border-2 border-black dark:border-white p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">

            {/* Top Close Button */}
            <button
              type="button"
              onClick={() => setIsSuccessOpen(false)}
              className="absolute top-4 right-4 p-2 text-neutral-500 hover:text-black dark:hover:text-white border border-transparent hover:border-black/20 dark:hover:border-white/20 transition-colors focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
              aria-label="Close success popup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Green Success Indicator only */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 border border-emerald-500 bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 block font-bold">
                  TRANSMISSION CONFIRMED
                </span>
                <span className="font-mono text-xs text-neutral-500">
                  SAVED TO GOOGLE SHEETS
                </span>
              </div>
            </div>

            {/* Header: Message Sent Successfully! */}
            <h3
              id="success-popup-title"
              className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-black dark:text-white"
            >
              Message Sent Successfully!
            </h3>

            {/* Confirmation message */}
            <p className="mt-4 font-sans text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed border-l-2 border-emerald-500 pl-4 py-1">
              Thank you for reaching out. Your message has been received, and I'll get back to you as soon as possible.
            </p>

            {/* Modal Actions */}
            <div className="mt-8 pt-6 border-t border-black/15 dark:border-white/15 flex items-center justify-between">
              <span className="font-mono text-[11px] text-neutral-500">
                [ STATUS // 200 OK ]
              </span>
              <button
                type="button"
                onClick={() => setIsSuccessOpen(false)}
                className="px-6 py-2.5 bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 border border-black dark:border-white font-mono text-xs font-bold uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
              >
                DISMISS
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};