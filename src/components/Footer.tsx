import React from 'react';
import { ArrowUp, Mail, MapPin, ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-surface border-t border-surface-border overflow-hidden transition-colors">
      {/* Top Champagne Gold Hairline Accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Subtle Ambient Glow */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[720px] h-[240px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Artistic Signature & Editorial Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-surface-border items-end">
          {/* Left: Signature Display Name */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center space-x-3">
              <div className="w-10 h-10 border border-primary/50 bg-surface-elevated flex items-center justify-center">
                <span className="font-display text-lg font-bold text-primary">AD</span>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-text-muted">
                Digital Portfolio
              </span>
            </div>

            <div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gold-gradient leading-none">
                {PORTFOLIO_DATA.profile.name}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-text-secondary max-w-md leading-relaxed">
                Computer Science and Engineering undergraduate crafting dependable software, practical web applications, and thoughtful digital experiences.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {PORTFOLIO_DATA.profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-500">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Open to Opportunities
              </span>
            </div>
          </div>

          {/* Middle: Section Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Socials & Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
              Connect
            </h3>
            <div className="flex flex-col space-y-2.5">
              <a
                href={PORTFOLIO_DATA.profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-4 py-2.5 bg-surface-elevated border border-surface-border hover:border-primary text-text-primary transition-colors"
              >
                <span className="inline-flex items-center space-x-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                  <GithubIcon className="w-4 h-4 text-primary" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-4 py-2.5 bg-surface-elevated border border-surface-border hover:border-primary text-text-primary transition-colors"
              >
                <span className="inline-flex items-center space-x-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                  <LinkedinIcon className="w-4 h-4 text-primary" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors" />
              </a>

              <a
                href={`mailto:${PORTFOLIO_DATA.profile.links.email}`}
                className="group flex items-center justify-between px-4 py-2.5 bg-surface-elevated border border-surface-border hover:border-primary text-text-primary transition-colors"
              >
                <span className="inline-flex items-center space-x-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>Email Me</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors" />
              </a>

              <a
                href={PORTFOLIO_DATA.profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-4 py-2.5 bg-surface-elevated border border-surface-border hover:border-primary text-text-primary transition-colors"
              >
                <span className="inline-flex items-center space-x-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                  <FileText className="w-4 h-4 text-primary" />
                  <span>Resume PDF</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-text-muted text-center sm:text-left">
            © {CURRENT_YEAR} {PORTFOLIO_DATA.profile.name}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            type="button"
            aria-label="Back to top"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-surface-elevated border border-surface-border hover:border-primary font-mono text-xs uppercase tracking-[0.14em] text-text-secondary hover:text-primary transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-primary" />
          </button>
        </div>
      </div>
    </footer>
  );
};
