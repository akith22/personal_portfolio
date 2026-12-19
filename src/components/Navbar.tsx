import { useState, useEffect, useCallback } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import MonogramLogo from './MonogramLogo';
import { navLinks, personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('home');
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - 96, 420) : 560;
      setScrolled(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    const sectionIds = ['about', 'experience', 'skills', 'portfolio', 'achievements', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -58% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Lock body scroll and listen for Escape when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith('#')) {
        e.preventDefault();
        setMobileOpen(false);
        if (onNavigate) {
          onNavigate(href);
        } else {
          const target = document.querySelector(href);
          target?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [onNavigate]
  );

  return (
    <>
      <header
        data-hero-nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-[#000000]/96 border-b border-white/10 py-3.5 shadow-[0_6px_28px_rgba(0,0,0,0.28)]'
            : 'bg-transparent py-6 lg:py-8'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Geometric AD Monogram Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            aria-label="Akith De Silva — Back to top"
            className="group relative z-50 inline-flex items-center focus-visible:outline-2"
          >
            {/* Desktop over-hero logo is black (on light grey left panel); switches to white when fixed black bar appears or on mobile */}
            <MonogramLogo
              className={`h-8 w-11 sm:h-9 sm:w-12 transition-all duration-300 group-hover:opacity-75 ${
                scrolled || mobileOpen
                  ? 'text-[#FFFFFF]'
                  : 'text-[#FFFFFF] lg:text-[#000000]'
              }`}
            />
          </a>

          {/* Desktop Navigation — positioned over black right portion of hero */}
          <nav
            aria-label="Primary navigation"
            className="surface-dark hidden lg:flex items-center gap-4 xl:gap-8"
          >
            {navLinks.map((link) => {
              const isActive = scrolled && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-display group relative py-1.5 text-[13px] xl:text-[14px] font-semibold tracking-[0.04em] text-[#FFFFFF] transition-opacity duration-200 hover:opacity-80"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#FFFFFF] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="font-display ml-1 inline-flex items-center justify-center rounded-full bg-[#FFFFFF] px-4 py-2 xl:px-5 xl:py-2.5 text-[12px] xl:text-[13px] font-bold uppercase tracking-[0.08em] text-[#000000] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#D7D7D7] hover:translate-y-[-1px]"
            >
              Contact Me
            </a>
          </nav>

          {/* Mobile Animated Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-overlay"
            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-[6px] text-[#FFFFFF] lg:hidden cursor-pointer"
          >
            <span
              className={`block h-[2px] w-6 bg-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileOpen ? 'translate-y-[8px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileOpen ? '-translate-y-[8px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Black Mobile Navigation Overlay */}
      <div
        id="mobile-navigation-overlay"
        aria-hidden={!mobileOpen}
        className={`surface-dark fixed inset-0 z-40 flex flex-col justify-between bg-[#000000] px-8 pt-28 pb-12 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100 visible'
            : 'pointer-events-none opacity-0 invisible'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col items-center justify-center gap-7 my-auto">
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => handleLinkClick(e, link.href)}
                style={{
                  transitionDelay: mobileOpen ? `${80 + idx * 55}ms` : '0ms',
                }}
                className={`font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.18em] text-[#FFFFFF] transition-all duration-400 ${
                  mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                } ${isActive ? 'underline underline-offset-8 decoration-2' : 'opacity-85 hover:opacity-100'}`}
              >
                {link.label}
              </a>
            );
          })}

          <a
            href="#contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={(e) => handleLinkClick(e, '#contact')}
            style={{
              transitionDelay: mobileOpen ? `${80 + navLinks.length * 55}ms` : '0ms',
            }}
            className={`font-display mt-4 inline-flex items-center justify-center rounded-full bg-[#FFFFFF] px-9 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-[#000000] transition-all duration-400 hover:bg-[#D7D7D7] ${
              mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            Contact Me
          </a>
        </nav>

        <div className="flex items-center justify-center gap-6 border-t border-white/15 pt-6">
          <a
            href={`mailto:${personalInfo.email}`}
            tabIndex={mobileOpen ? 0 : -1}
            aria-label="Email Akith De Silva"
            className="p-2 text-[#B5B5B5] transition-colors hover:text-[#FFFFFF]"
          >
            <FiMail className="h-5 w-5" />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileOpen ? 0 : -1}
            aria-label="GitHub profile"
            className="p-2 text-[#B5B5B5] transition-colors hover:text-[#FFFFFF]"
          >
            <FiGithub className="h-5 w-5" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={mobileOpen ? 0 : -1}
            aria-label="LinkedIn profile"
            className="p-2 text-[#B5B5B5] transition-colors hover:text-[#FFFFFF]"
          >
            <FiLinkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </>
  );
}
