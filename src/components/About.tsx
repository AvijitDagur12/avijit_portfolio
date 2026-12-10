import React from 'react';
import { motion } from 'framer-motion';
import { Compass, CheckSquare, Users, BookOpen, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const PILLAR_ICONS = [Wrench, CheckSquare, Users, BookOpen];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>01 // About Me</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-[1.08]">
            {PORTFOLIO_DATA.about.heading.split(',')[0]},{' '}
            <span className="italic font-semibold text-gold-gradient">
              {PORTFOLIO_DATA.about.heading.split(',')[1]}
            </span>
          </h2>
        </motion.div>

        {/* Main Two-Column Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-surface-elevated border border-surface-border p-6 sm:p-10 space-y-6 relative"
          >
            <span className="absolute top-0 left-0 w-16 h-[2px] bg-primary" />

            <p className="font-display text-xl sm:text-2xl italic font-medium text-text-primary leading-snug border-l-2 border-primary pl-4">
              “{PORTFOLIO_DATA.about.lead}”
            </p>

            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
              {PORTFOLIO_DATA.about.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Snapshot Strip */}
            <div className="pt-6 border-t border-surface-border grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PORTFOLIO_DATA.about.highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    {item.label}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-text-primary">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engineering Principles Column */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {PORTFOLIO_DATA.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group bg-surface border border-surface-border hover:border-surface-border-hover p-5 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 shrink-0 border border-primary/30 bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
