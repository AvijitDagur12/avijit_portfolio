import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, type Project } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';

const getFallbackSvg = (id: string) => {
  switch (id) {
    case 'digital-panchayat-portal':
      return '/assets/projects/panchayat-preview.svg';
    case 'ztag':
      return '/assets/projects/ztag-preview.svg';
    default:
      return '/assets/projects/moneytrack-preview.svg';
  }
};

const ProjectEditorialCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => {
  const [imgError, setImgError] = useState(false);
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group bg-surface-elevated border border-surface-border hover:border-surface-border-hover flex flex-col justify-between transition-all duration-300 hover:shadow-editorial-light dark:hover:shadow-editorial"
    >
      <div>
        {/* Editorial Top Meta Strip */}
        <div className="px-6 py-3.5 border-b border-surface-border bg-surface/60 flex items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold text-primary">
              {indexLabel}
            </span>
            <span className="w-4 h-px bg-surface-border" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
              {project.category}
            </span>
          </div>
          {project.badge && (
            <span className="px-2.5 py-0.5 border border-primary/30 bg-primary/10 font-mono text-[10px] uppercase tracking-[0.14em] text-primary font-semibold">
              {project.badge}
            </span>
          )}
        </div>

        {/* Project Visual Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface border-b border-surface-border">
          <img
            src={
              imgError
                ? getFallbackSvg(project.id)
                : project.imagePath || getFallbackSvg(project.id)
            }
            alt={`${project.title} preview`}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none"
          />
        </div>

        {/* Narrative & Tech Stack */}
        <div className="p-6 sm:p-7 space-y-4">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary group-hover:text-primary transition-colors tracking-tight">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-primary/90 mt-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-sm text-text-secondary leading-relaxed">
            {project.description}
          </p>

          {/* Technology Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-surface border border-surface-border font-mono text-[11px] text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 sm:px-7 py-4 border-t border-surface-border bg-surface/40 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
          {project.date || 'Featured Build'}
        </span>

        <div className="flex items-center space-x-2.5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 border border-surface-border hover:border-primary bg-surface text-text-primary hover:text-primary font-mono text-xs uppercase tracking-[0.12em] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-primary text-primary-foreground border border-primary font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-200 hover:shadow-glow-gold"
            >
              <span>{project.id === 'volumex' ? 'Download APK' : 'Live Demo'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 sm:py-28 relative border-t border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl">
            <div className="flex items-center space-x-3 font-mono text-xs uppercase tracking-[0.24em] text-primary font-semibold mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>02 // Selected Works</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-[1.08]">
              Featured{' '}
              <span className="italic font-semibold text-gold-gradient">
                Projects
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed">
              Practical applications spanning public-service portals, collaborative web apps, personal finance, and native Android utilities.
            </p>
          </div>

          <a
            href={PORTFOLIO_DATA.profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center space-x-2 px-4 py-2.5 border border-surface-border hover:border-primary bg-surface text-text-primary hover:text-primary font-mono text-xs uppercase tracking-[0.14em] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* Editorial 2-Column Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <ProjectEditorialCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
