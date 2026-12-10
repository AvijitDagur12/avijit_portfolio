import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export const Hero: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const [backdropError, setBackdropError] = useState(false);
  const [failedToolLogos, setFailedToolLogos] = useState<Record<string, boolean>>({});

  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 flex items-center overflow-hidden"
    >
      {/* Subtle atmospheric lighting */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[440px] h-[440px] bg-accent-electric/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT SIDE: Name, Introduction, AI Tools Animation & Action Buttons */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 sm:space-y-7 order-1">
            {/* Editorial Status Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-surface-border bg-surface/80 backdrop-blur-sm font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Software Developer · B.Tech CSE</span>
            </motion.div>

            {/* Primary Focal Point: Avijit Dagur */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-3"
            >
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-primary font-semibold">
                Hello, I am
              </p>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-bold tracking-tight leading-[0.98] text-gold-gradient hero-name-glow">
                {PORTFOLIO_DATA.profile.name}
              </h1>
              <p className="font-sans text-lg sm:text-xl md:text-2xl font-semibold text-text-primary tracking-tight pt-1">
                {PORTFOLIO_DATA.profile.headline}
              </p>
            </motion.div>

            {/* Concise Professional Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-sm sm:text-base lg:text-lg text-text-secondary max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {PORTFOLIO_DATA.profile.summary}
            </motion.p>

            {/* AI & Modern Workflow Logos — Staggered Entrance & Subtle Floating Motion */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="pt-1 space-y-2.5"
            >
              <div className="flex items-center justify-center lg:justify-start gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted">
                <Sparkles className="w-3 h-3 text-primary" />
                <span>AI-Augmented Engineering Stack</span>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                {PORTFOLIO_DATA.profile.aiTools.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    initial={{ opacity: 0, y: 16, scale: 0.86 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.3 + index * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative"
                  >
                    <motion.div
                      animate={{ y: [0, -3.5, 0] }}
                      transition={{
                        duration: 3.4 + (index % 3) * 0.5,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                        delay: index * 0.22,
                      }}
                      title={tool.name}
                      className={`w-9 h-9 border border-surface-border p-1.5 flex items-center justify-center shadow-sm transition-all duration-300 group-hover:border-primary group-hover:scale-110 group-hover:shadow-glow-gold ${
                        tool.darkSurface ? 'bg-[#0B111E]' : 'bg-white/95'
                      }`}
                    >
                      {failedToolLogos[tool.name] ? (
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            tool.darkSurface ? 'text-[#E8CE82]' : 'text-[#0B111E]'
                          }`}
                        >
                          {tool.name.slice(0, 2).toUpperCase()}
                        </span>
                      ) : (
                        <img
                          src={tool.logoUrl}
                          alt={tool.name}
                          onError={() =>
                            setFailedToolLogos((prev) => ({ ...prev, [tool.name]: true }))
                          }
                          className="w-full h-full object-contain"
                          loading="eager"
                        />
                      )}
                    </motion.div>

                    {/* Clean hover tooltip */}
                    <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 bg-surface-elevated border border-surface-border text-[10px] font-mono text-text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                      {tool.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons & Direct Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3"
            >
              <a
                href={PORTFOLIO_DATA.profile.links.resume}
                download="Avijit_Dagur_Resume.pdf"
                className="group inline-flex items-center space-x-2.5 px-6 py-3.5 bg-primary text-primary-foreground border border-primary font-mono text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-glow-gold hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center space-x-2.5 px-6 py-3.5 bg-surface/80 hover:bg-surface-elevated text-text-primary border border-surface-border hover:border-primary font-mono text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span>Get In Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <div className="flex items-center space-x-2 pl-1">
                <a
                  href={PORTFOLIO_DATA.profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="w-11 h-11 flex items-center justify-center border border-surface-border bg-surface/80 hover:border-primary text-text-secondary hover:text-primary transition-all duration-200 hover:-translate-y-0.5"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_DATA.profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="w-11 h-11 flex items-center justify-center border border-surface-border bg-surface/80 hover:border-primary text-text-secondary hover:text-primary transition-all duration-200 hover:-translate-y-0.5"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Editorial Portrait with Oil-Painting-Inspired Layered Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end order-2"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[410px] group">
              {/* Outer Ambient Chiaroscuro Aura */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-primary/25 via-accent-electric/10 to-primary/20 blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

              {/* Gallery Museum Frame */}
              <div className="relative bg-surface-elevated border border-surface-border p-3 shadow-editorial dark:shadow-editorial transition-colors duration-300">
                {/* Corner Gold Registration Marks */}
                <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-primary pointer-events-none z-30" />
                <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-primary pointer-events-none z-30" />
                <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-primary pointer-events-none z-30" />
                <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-primary pointer-events-none z-30" />

                {/* Layered Oil-Painting Canvas + Real Portrait Composition */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#080D18] border border-surface-border">
                  {/* Layer 1: Bespoke Oil-Painting Canvas Backdrop */}
                  {!backdropError ? (
                    <motion.img
                      src={PORTFOLIO_DATA.profile.portraitBackdrop}
                      alt=""
                      aria-hidden="true"
                      onError={() => setBackdropError(true)}
                      animate={{ scale: [1, 1.03, 1] }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 w-full h-full object-cover opacity-95 select-none pointer-events-none"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_55%_38%,rgba(212,175,55,0.42),rgba(19,35,62,0.85)_55%,#060911_100%)]"
                    />
                  )}

                  {/* Layer 2: Painterly Chiaroscuro Halo & Canvas Weave Texture */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_52%_36%,rgba(232,206,130,0.28)_0%,rgba(56,189,248,0.08)_42%,rgba(6,9,17,0.72)_100%)] pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 oil-canvas-grain opacity-30 mix-blend-overlay pointer-events-none"
                  />

                  {/* Layer 3: Avijit Dagur's Real Portrait (Unobscured, Prominent Foreground) */}
                  <img
                    src={
                      imageError
                        ? PORTFOLIO_DATA.profile.avatarPlaceholder
                        : PORTFOLIO_DATA.profile.avatarImage
                    }
                    alt="Portrait of Avijit Dagur"
                    onError={() => setImageError(true)}
                    loading="eager"
                    className="relative z-10 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025] drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
                  />

                  {/* Layer 4: Subtle Edge Vignette & Lower Tonal Integration */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-20 bg-gradient-to-t from-[#060911]/85 via-transparent to-[#060911]/20 pointer-events-none"
                  />

                  {/* Top-Right Studio Edition Tag */}
                  <div className="absolute top-3 right-3 z-20 px-2.5 py-1 bg-[#060911]/75 backdrop-blur-md border border-primary/40 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8CE82]">
                    OPEN TO WORK
                  </div>
                </div>

                {/* Editorial Nameplate */}
                <div className="pt-3 px-1 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-semibold text-text-primary leading-tight">
                      {PORTFOLIO_DATA.profile.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-primary" />
                      <span>Kolkata, India</span>
                    </p>
                  </div>

                  <span className="px-2.5 py-1 border border-primary/30 bg-primary/10 font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-semibold">
                    CSE · B.Tech
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
