import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../context/themeStore';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    window.setTimeout(() => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.history.replaceState(null, '', href);
    }, 80);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'editorial-nav py-3 shadow-lg shadow-black/15 dark:shadow-black/50'
          : 'bg-background/70 backdrop-blur-md border-b border-surface-border/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Monogram & Name — strictly rectangular, zero border radius */}
          <a
            href="#home"
            className="group flex items-center space-x-3 rounded-none focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <div className="w-10 h-10 rounded-none border border-primary/50 bg-surface-elevated flex items-center justify-center relative overflow-hidden transition-colors duration-300 group-hover:border-primary">
              <span className="font-display text-lg font-bold tracking-wider text-primary relative z-10">
                AD
              </span>
              <span className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold tracking-wide text-text-primary group-hover:text-primary transition-colors duration-300">
                {PORTFOLIO_DATA.profile.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted mt-1">
                Software Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation — sharp rectangular container and links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center border border-surface-border bg-surface/80 backdrop-blur-md rounded-none"
          >
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`group relative px-4 py-2.5 text-xs font-mono uppercase tracking-[0.14em] rounded-none transition-colors duration-200 ${
                    isActive
                      ? 'text-primary font-semibold bg-primary/5'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/70'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>

                  {/* Hover underline sweep */}
                  {!isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary/50 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  )}

                  {/* Active section sliding indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary shadow-[0_0_12px_var(--color-accent-glow)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Theme Switcher + CTA — zero border radius */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              type="button"
              className="w-10 h-10 rounded-none flex items-center justify-center border border-surface-border bg-surface/80 hover:border-primary text-text-secondary hover:text-primary transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-primary" />
              ) : (
                <Moon className="w-4 h-4 text-primary" />
              )}
            </button>

            <a
              href="#contact"
              className="group relative inline-flex items-center space-x-2 px-5 py-2.5 rounded-none border border-primary bg-primary text-primary-foreground font-mono text-xs font-semibold uppercase tracking-[0.15em] overflow-hidden transition-all duration-300 hover:shadow-glow-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            >
              <span className="relative z-10">Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Controls — zero border radius */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              type="button"
              className="w-10 h-10 rounded-none flex items-center justify-center border border-surface-border bg-surface text-text-secondary hover:text-primary hover:border-primary transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-primary" />
              ) : (
                <Moon className="w-4 h-4 text-primary" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
              className="w-10 h-10 rounded-none flex items-center justify-center border border-surface-border bg-surface text-text-primary hover:border-primary transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer — sharp rectangular layout */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden editorial-panel border-t border-surface-border mt-3 rounded-none"
          >
            <nav aria-label="Mobile Navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleMobileNavClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-none border-b border-surface-border/60 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? 'text-primary font-semibold bg-primary/10 border-l-2 border-l-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/60'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 bg-primary" />}
                  </a>
                );
              })}

              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleMobileNavClick(e, '#contact')}
                  className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-none bg-primary text-primary-foreground font-mono text-xs font-semibold uppercase tracking-[0.16em]"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
