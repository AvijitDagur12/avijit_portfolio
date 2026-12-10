import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Code2, Server, Database, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

const CATEGORY_ICONS = {
  languages: Code2,
  backend: Server,
  databases: Database,
  tools: Terminal,
} as const;

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 relative border-t border-surface-border overflow-hidden">
      {/* Subtle radial aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[340px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>03 // Technical Stack</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-[1.08]">
            Technical{' '}
            <span className="italic font-semibold text-gold-gradient">
              Capabilities
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
            Core languages, application frameworks, databases, and developer tooling I work with regularly.
          </p>
        </motion.div>

        {/* Categorized 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PORTFOLIO_DATA.skillCategories.map((category, catIdx) => {
            const CategoryIcon = CATEGORY_ICONS[category.id];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="bg-surface-elevated border border-surface-border p-6 sm:p-8 flex flex-col space-y-6 relative"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-surface-border">
                  <div>
                    <div className="flex items-center space-x-2.5">
                      <span className="font-mono text-xs text-primary font-bold">
                        0{catIdx + 1}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-text-primary tracking-tight">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-text-muted mt-1">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="w-10 h-10 shrink-0 border border-primary/30 bg-primary/10 flex items-center justify-center text-primary">
                    <CategoryIcon className="w-4 h-4" />
                  </div>
                </div>

                {/* Technology Grid inside category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.items.map((item, itemIdx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: 0.05 * itemIdx }}
                      className="group flex items-center space-x-3 px-4 py-3 bg-surface border border-surface-border hover:border-primary/60 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="w-6 h-6 shrink-0 flex items-center justify-center text-text-primary transition-transform duration-200 group-hover:scale-110">
                        <TechIcon id={item.id} className="w-5 h-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-text-primary group-hover:text-primary transition-colors leading-snug">
                        {item.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
