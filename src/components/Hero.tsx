import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPanelRef = useRef<HTMLDivElement>(null);
  const desktopPortraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop coordinated opening sequence (~1.25s total)
      mm.add('(min-width: 1024px)', () => {
        const navHeader = document.querySelector('[data-hero-nav]');

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
        });

        // 1. Diagonal split reveal via sharp clip-path wipe
        if (desktopPanelRef.current) {
          tl.fromTo(
            desktopPanelRef.current,
            { clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)' },
            {
              clipPath:
                window.innerWidth >= 1280
                  ? 'polygon(0 0, 55% 0, 45% 100%, 0 100%)'
                  : 'polygon(0 0, 48% 0, 40% 100%, 0 100%)',
              duration: 0.72,
              ease: 'power4.out',
              clearProps: 'clipPath',
            },
            0
          );
        }

        // 2. Navigation and logo reveal
        if (navHeader) {
          tl.fromTo(
            navHeader,
            { opacity: 0, y: -12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              clearProps: 'opacity,transform',
            },
            0.18
          );
        }

        // 3. Intro ("Hi, I am") vertical text mask reveal
        tl.fromTo(
          '.hero-desk-intro',
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.55,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.25
        );

        // 4. Name ("Akith De Silva") upward motion
        tl.fromTo(
          '.hero-desk-name',
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.65,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.35
        );

        // 5. Professional title
        tl.fromTo(
          '.hero-desk-role',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            clearProps: 'opacity,transform',
          },
          0.52
        );

        // 6. Portrait subtle opacity + scale transition
        if (desktopPortraitRef.current) {
          tl.fromTo(
            desktopPortraitRef.current,
            { opacity: 0, scale: 1.04, y: 16 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'opacity,scale',
            },
            0.3
          );
        }

        // 7. Social icons & Download CV staggered into position
        tl.fromTo(
          '.hero-desk-action',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: 0.06,
            clearProps: 'opacity,transform',
          },
          0.64
        );

        // Subtle portrait scroll parallax
        if (desktopPortraitRef.current && sectionRef.current) {
          gsap.to(desktopPortraitRef.current, {
            y: 38,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      });

      // Mobile coordinated entrance
      mm.add('(max-width: 1023px)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(
          '.hero-mob-portrait',
          {
            opacity: 0,
            scale: 1.03,
            duration: 0.75,
            clearProps: 'opacity,transform',
          },
          0.08
        )
          .from(
            '.hero-mob-intro',
            {
              yPercent: 110,
              duration: 0.55,
              ease: 'power4.out',
              clearProps: 'transform',
            },
            0.25
          )
          .from(
            '.hero-mob-name',
            {
              yPercent: 110,
              duration: 0.65,
              ease: 'power4.out',
              clearProps: 'transform',
            },
            0.36
          )
          .from(
            '.hero-mob-role',
            {
              opacity: 0,
              y: 14,
              duration: 0.5,
              clearProps: 'opacity,transform',
            },
            0.54
          )
          .from(
            '.hero-mob-action',
            {
              opacity: 0,
              y: 14,
              duration: 0.45,
              stagger: 0.07,
              clearProps: 'opacity,transform',
            },
            0.66
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const socialItems = [
    {
      label: 'Email Akith De Silva',
      href: `mailto:${personalInfo.email}`,
      icon: FiMail,
      external: false,
    },
    {
      label: 'GitHub Profile',
      href: personalInfo.github,
      icon: FiGithub,
      external: true,
    },
    {
      label: 'LinkedIn Profile',
      href: personalInfo.linkedin,
      icon: FiLinkedin,
      external: true,
    },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative w-full bg-[#000000] overflow-hidden"
    >
      {/* =======================================================
          DESKTOP HERO (>= 1024px) — Asymmetric Diagonal Split
         ======================================================= */}
      <div className="hidden lg:block relative w-full h-[90vh] min-h-[670px] max-h-[960px]">
        {/* Pure Black Right Half with Large Bottom-Aligned Portrait */}
        <div
          ref={desktopPortraitRef}
          className="pointer-events-none absolute inset-y-0 right-0 left-[46%] xl:left-[48%] z-10 flex items-end justify-center overflow-hidden"
        >
          <img
            src="/profile-cutout.png"
            alt="Akith De Silva"
            width={800}
            height={800}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-[78%] xl:h-[83%] max-h-[760px] w-auto max-w-none object-contain object-bottom select-none"
          />
        </div>

        {/* Light Grey Left Diagonal Panel (#D7D7D7) */}
        <div
          ref={desktopPanelRef}
          className="hero-left-panel absolute inset-0 z-20"
          aria-hidden="true"
        />

        {/* Foreground Typography & Actions aligned in Left Safe Zone */}
        <div className="relative z-30 mx-auto flex h-full w-full max-w-[1440px] items-center px-9 xl:px-16">
          <div className="w-[42%] xl:w-[48%] pt-10 pr-4 xl:pr-6">
            <span className="reveal-mask mb-3">
              <p
                className="hero-desk-intro font-display m-0 font-semibold text-[#000000] tracking-[-0.01em]"
                style={{ fontSize: 'var(--text-hero-intro)' }}
              >
                {personalInfo.greeting}
              </p>
            </span>

            <span className="reveal-mask mb-3">
              <h1
                className="hero-desk-name font-display m-0 font-bold text-[#000000] tracking-[-0.03em] leading-[1.03]"
                style={{ fontSize: 'var(--text-hero-name)' }}
              >
                {personalInfo.displayName}
              </h1>
            </span>

            <p
              className="hero-desk-role font-display m-0 font-semibold text-[#686868] tracking-[0.01em]"
              style={{ fontSize: 'var(--text-hero-role)' }}
            >
              {personalInfo.role}
            </p>

            {/* Social Square Buttons + Minimal Download CV */}
            <div className="mt-10 xl:mt-12 flex flex-wrap items-center gap-3 xl:gap-4">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="hero-desk-action hero-social-btn"
                  >
                    <Icon className="h-[21px] w-[21px]" strokeWidth={2} />
                  </a>
                );
              })}

              <a
                href={personalInfo.cvPath}
                download="Akith_De_Silva_CV.pdf"
                className="hero-desk-action font-display xl:ml-1 inline-flex h-12 items-center gap-2 xl:gap-2.5 border-2 border-[#000000] bg-transparent px-4 xl:px-5 text-[11px] xl:text-xs font-bold uppercase tracking-[0.15em] xl:tracking-[0.18em] text-[#000000] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#000000] hover:text-[#FFFFFF] hover:-translate-y-[2px]"
              >
                <FiDownload className="h-4 w-4" strokeWidth={2.2} />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =======================================================
          MOBILE & TABLET HERO (< 1024px) — Purpose-Built Layout
         ======================================================= */}
      <div className="lg:hidden relative w-full bg-[#000000]">
        {/* Upper Black Studio Portrait Stage */}
        <div className="relative flex w-full items-end justify-center overflow-hidden pt-20 sm:pt-24">
          <img
            src="/profile-cutout.png"
            alt="Akith De Silva"
            width={800}
            height={800}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="hero-mob-portrait h-[300px] sm:h-[380px] md:h-[440px] w-auto object-contain object-bottom select-none"
          />
        </div>

        {/* Diagonal Light-Grey Foreground Wedge */}
        <div className="hero-mobile-wedge relative z-20 -mt-9 sm:-mt-12 px-6 pt-16 pb-12 sm:px-10 sm:pt-20 sm:pb-16">
          <div className="mx-auto max-w-[600px]">
            <span className="reveal-mask mb-1.5">
              <p
                className="hero-mob-intro font-display m-0 font-semibold text-[#000000]"
                style={{ fontSize: 'clamp(1.15rem, 4.5vw, 1.75rem)' }}
              >
                {personalInfo.greeting}
              </p>
            </span>

            <span className="reveal-mask mb-2">
              <h1
                className="hero-mob-name font-display m-0 font-bold text-[#000000] tracking-[-0.03em] leading-[1.04]"
                style={{ fontSize: 'clamp(2.25rem, 10vw, 4rem)' }}
              >
                {personalInfo.displayName}
              </h1>
            </span>

            <p
              className="hero-mob-role font-display m-0 font-semibold text-[#686868]"
              style={{ fontSize: 'clamp(0.92rem, 3.6vw, 1.25rem)' }}
            >
              {personalInfo.role}
            </p>

            {/* Touch-Friendly Social Icons & Download CV */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="hero-mob-action hero-social-btn"
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </a>
                );
              })}

              <a
                href={personalInfo.cvPath}
                download="Akith_De_Silva_CV.pdf"
                className="hero-mob-action font-display inline-flex h-12 items-center gap-2 border-2 border-[#000000] bg-transparent px-4 sm:px-5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#000000] transition-colors duration-250 hover:bg-[#000000] hover:text-[#FFFFFF]"
              >
                <FiDownload className="h-4 w-4" strokeWidth={2.2} />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
