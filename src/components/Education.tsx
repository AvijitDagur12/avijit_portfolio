import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, CheckCircle2, Building2, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA, type EducationItem } from '../data/portfolioData';

const TimelineMilestone: React.FC<{ edu: EducationItem; index: number; isLast: boolean }> = ({
  edu,
  index,
  isLast,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="relative pl-10 sm:pl-14 pb-12 sm:pb-16"
    >
      {/* Vertical Spine Line */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[15px] top-8 bottom-0 w-px bg-gradient-to-b from-primary via-primary/40 to-surface-border"
        />
      )}

      {/* Glowing Timeline Indicator Node */}
      <div
        aria-hidden="true"
        className="absolute left-0 sm:left-1 top-2 flex items-center justify-center"
      >
        {edu.isCurrent ? (
          <div className="relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 bg-background border-2 border-primary shadow-glow-gold">
            <span className="animate-ping absolute inline-flex h-4 w-4 bg-primary/40" />
            <span className="relative w-2.5 h-2.5 bg-primary" />
          </div>
        ) : (
          <div className="w-6 h-6 sm:w-7 sm:h-7 bg-surface-elevated border border-primary/60 flex items-center justify-center">
            <span className="w-2 h-2 bg-primary/80" />
          </div>
        )}
      </div>

      {/* Horizontal Connector Arm */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute left-[31px] top-[21px] w-6 h-px bg-primary/40"
      />

      {/* Milestone Card */}
      <div
        className={`bg-surface-elevated border transition-all duration-300 ${
          edu.isCurrent
            ? 'border-primary/50 shadow-glow-gold/20'
            : 'border-surface-border hover:border-surface-border-hover'
        }`}
      >
        {/* Top Metadata Bar */}
        <div className="px-6 py-4 border-b border-surface-border bg-surface/60 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] border ${
                edu.isCurrent
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-surface border-primary/40 text-primary'
              }`}
            >
              {edu.status}
            </span>
            <span className="inline-flex items-center font-mono text-xs font-medium text-text-secondary">
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-primary" />
              {edu.period}
            </span>
          </div>

          <span className="inline-flex items-center font-mono text-xs text-text-muted">
            <Building2 className="w-3.5 h-3.5 mr-1.5 text-primary" />
            {edu.institution}
          </span>
        </div>

        {/* Content & Campus Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight leading-tight">
                {edu.degree}
              </h3>
              <p className="mt-1.5 inline-flex items-center text-sm font-medium text-primary">
                <MapPin className="w-3.5 h-3.5 mr-1.5" />
                {edu.institution}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
                Academic Focus
              </p>
              <ul className="space-y-2.5">
                {edu.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-text-secondary leading-relaxed">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Campus Photography Panel */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-surface-border bg-surface group">
              <img
                src={imgError ? edu.imagePlaceholder : edu.image}
                alt={edu.imageAlt}
                onError={() => setImgError(true)}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E8CE82] bg-black/70 px-2.5 py-1 border border-white/15">
                  Campus
                </span>
                <span className="font-mono text-[10px] tracking-wider text-white/90 bg-black/70 px-2.5 py-1 border border-white/15">
                  {edu.period}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 sm:py-28 relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>04 // Academic Timeline</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-[1.08]">
            Education{' '}
            <span className="italic font-semibold text-gold-gradient">
              Journey
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
            Formal computer science milestones building from foundational engineering to undergraduate specialization.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="max-w-5xl">
          {PORTFOLIO_DATA.education.map((edu, index) => (
            <TimelineMilestone
              key={edu.id}
              edu={edu}
              index={index}
              isLast={index === PORTFOLIO_DATA.education.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
