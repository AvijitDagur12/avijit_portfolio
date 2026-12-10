import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  Building2,
  ExternalLink,
  Eye,
  FileText,
  X,
  Download,
  BadgeCheck,
} from 'lucide-react';
import { PORTFOLIO_DATA, type CertificationItem } from '../data/portfolioData';

export const CertificationsExperience: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-28 relative border-t border-surface-border overflow-hidden"
    >
      {/* Subtle radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>05 // Credentials & Experience</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-[1.08]">
            Certifications &{' '}
            <span className="italic font-semibold text-gold-gradient">
              Experience
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
            Verified technical certifications and practical industry internship exposure — preview each credential or open the original document directly.
          </p>
        </motion.div>

        {/* PART 1: ALL CERTIFICATES GALLERY */}
        <div className="mb-16 sm:mb-20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-surface-border">
            <div className="flex items-center space-x-2 font-mono text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold">
              <BadgeCheck className="w-4 h-4 text-primary" />
              <span>Verified Certificates ({PORTFOLIO_DATA.certifications.length})</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
              Click preview or open original file
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group bg-surface-elevated border border-surface-border hover:border-surface-border-hover flex flex-col justify-between transition-all duration-300 hover:shadow-editorial-light dark:hover:shadow-editorial"
              >
                <div>
                  {/* Crisp Certificate Preview Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Preview ${cert.name} certificate`}
                    className="relative w-full aspect-[16/11] bg-white overflow-hidden border-b border-surface-border block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img
                      src={cert.previewImage}
                      alt={`${cert.name} certificate issued by ${cert.issuer}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center space-x-2 px-3.5 py-2 bg-[#060911]/90 border border-primary/60 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E8CE82]">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick Preview</span>
                      </span>
                    </div>

                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#060911]/85 border border-white/15 font-mono text-[10px] uppercase tracking-wider text-[#E8CE82]">
                      {cert.documentType === 'pdf' ? 'PDF' : 'IMAGE'}
                    </span>
                  </button>

                  {/* Certificate Details */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-primary">
                      <span className="uppercase tracking-[0.14em] font-semibold truncate">
                        {cert.issuer}
                      </span>
                      <span className="shrink-0 text-text-muted">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary group-hover:text-primary transition-colors leading-snug">
                      {cert.name}
                    </h3>

                    {cert.credentialDetail && (
                      <p className="font-mono text-[11px] text-text-muted">
                        {cert.credentialDetail}
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="px-5 sm:px-6 py-4 border-t border-surface-border bg-surface/50 flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 border border-surface-border hover:border-primary bg-surface text-text-primary hover:text-primary font-mono text-[11px] uppercase tracking-[0.12em] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-3.5 py-2 bg-primary text-primary-foreground border border-primary font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-all hover:shadow-glow-gold"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>
                      {cert.documentType === 'pdf' ? 'Open PDF' : 'Open File'}
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* PART 2: INTERNSHIP EXPERIENCE */}
        <div>
          <div className="flex items-center space-x-2 font-mono text-xs uppercase tracking-[0.2em] text-text-secondary font-semibold mb-6 pb-3 border-b border-surface-border">
            <Briefcase className="w-4 h-4 text-primary" />
            <span>Internship Experience</span>
          </div>

          <div className="space-y-6">
            {PORTFOLIO_DATA.experiences.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="bg-surface-elevated border border-surface-border hover:border-surface-border-hover p-6 sm:p-8 transition-colors duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-surface-border">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                      {exp.role}
                    </h3>
                    <p className="inline-flex items-center space-x-2 text-sm font-medium text-primary mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <span className="self-start lg:self-auto inline-flex items-center space-x-2 px-3.5 py-1.5 bg-primary/10 border border-primary/30 font-mono text-xs text-primary font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.duration}</span>
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base text-text-secondary leading-relaxed max-w-4xl">
                  {exp.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-surface border border-surface-border font-mono text-xs text-text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CERTIFICATE PREVIEW MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-surface-elevated border border-primary/50 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Header */}
              <div className="px-5 sm:px-6 py-4 border-b border-surface-border bg-surface flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary font-semibold">
                    {selectedCert.issuer} · {selectedCert.issueDate}
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-text-primary truncate"
                  >
                    {selectedCert.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 shrink-0 flex items-center justify-center border border-surface-border hover:border-primary text-text-secondary hover:text-primary transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Preview Body */}
              <div className="p-4 sm:p-6 overflow-auto bg-background/80 flex-1 flex items-center justify-center">
                <img
                  src={selectedCert.previewImage}
                  alt={`${selectedCert.name} full preview`}
                  className="max-h-[64vh] w-auto object-contain border border-surface-border bg-white shadow-lg"
                />
              </div>

              {/* Modal Footer */}
              <div className="px-5 sm:px-6 py-4 border-t border-surface-border bg-surface flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-text-muted">
                  {selectedCert.credentialDetail && (
                    <span>{selectedCert.credentialDetail}</span>
                  )}
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center space-x-1"
                    >
                      <span>Verify Online</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center space-x-3">
                  <a
                    href={selectedCert.documentUrl}
                    download
                    className="inline-flex items-center space-x-1.5 px-4 py-2 border border-surface-border hover:border-primary text-text-primary hover:text-primary font-mono text-xs uppercase tracking-[0.12em] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <a
                    href={selectedCert.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-primary text-primary-foreground border border-primary font-mono text-xs font-semibold uppercase tracking-[0.12em] hover:shadow-glow-gold transition-all"
                  >
                    <span>
                      Open Original {selectedCert.documentType === 'pdf' ? 'PDF' : 'File'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
