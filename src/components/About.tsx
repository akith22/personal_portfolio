import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import GeometricDivider from './GeometricDivider';
import { aboutContent } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function PillarIcon({ id }: { id: string }) {
  if (id === 'backend') {
    // Minimal architectural server/layers line icon
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-14 w-14 text-[#000000] opacity-[0.14]"
        aria-hidden="true"
      >
        <rect x="8" y="10" width="48" height="12" stroke="currentColor" strokeWidth="2.2" />
        <rect x="8" y="26" width="48" height="12" stroke="currentColor" strokeWidth="2.2" />
        <rect x="8" y="42" width="48" height="12" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="16" cy="16" r="1.8" fill="currentColor" />
        <circle cx="16" cy="32" r="1.8" fill="currentColor" />
        <circle cx="16" cy="48" r="1.8" fill="currentColor" />
        <line x1="26" y1="16" x2="48" y2="16" stroke="currentColor" strokeWidth="1.8" />
        <line x1="26" y1="32" x2="48" y2="32" stroke="currentColor" strokeWidth="1.8" />
        <line x1="26" y1="48" x2="42" y2="48" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }

  if (id === 'fullstack') {
    // Minimal architectural viewport / grid composition line icon
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-14 w-14 text-[#000000] opacity-[0.14]"
        aria-hidden="true"
      >
        <rect x="6" y="10" width="52" height="44" stroke="currentColor" strokeWidth="2.2" />
        <line x1="6" y1="21" x2="58" y2="21" stroke="currentColor" strokeWidth="2.2" />
        <line x1="24" y1="21" x2="24" y2="54" stroke="currentColor" strokeWidth="1.8" />
        <path d="M34 34L40 39L34 44" stroke="currentColor" strokeWidth="2.2" />
        <line x1="43" y1="44" x2="50" y2="44" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    );
  }

  // testing & deployment: precision verification / release reticle
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="h-14 w-14 text-[#000000] opacity-[0.14]"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="2.2" />
      <path d="M22 32.5L29 39.5L43 24.5" stroke="currentColor" strokeWidth="2.6" />
      <line x1="32" y1="4" x2="32" y2="10" stroke="currentColor" strokeWidth="2" />
      <line x1="32" y1="54" x2="32" y2="60" stroke="currentColor" strokeWidth="2" />
      <line x1="4" y1="32" x2="10" y2="32" stroke="currentColor" strokeWidth="2" />
      <line x1="54" y1="32" x2="60" y2="32" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-intro-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.about-intro-reveal',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.about-pillar', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.about-pillars-wrap',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.about-edu-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.about-edu-reveal',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const topPillars = aboutContent.pillars.slice(0, 2);
  const bottomPillar = aboutContent.pillars[2];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Me"
      className="w-full bg-[#F5F5F5] py-24 sm:py-28 lg:py-32 text-[#000000]"
    >
      <div className="editorial-container">
        <SectionHeading title="ABOUT ME" tone="light" />

        {/* Concise Natural Introduction */}
        <p className="about-intro-reveal font-body mx-auto mt-12 max-w-[740px] text-center text-[16px] sm:text-[17px] leading-[1.85] text-[#1A1A1A]">
          {aboutContent.intro}
        </p>

        <GeometricDivider tone="light" className="my-16 sm:my-20" />

        {/* Asymmetric Three Editorial Content Blocks: 2 Above, 1 Centred Below */}
        <div className="about-pillars-wrap mx-auto max-w-[960px]">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-16">
            {topPillars.map((pillar) => (
              <article key={pillar.id} className="about-pillar relative pl-2 sm:pl-4">
                <div className="relative mb-4 flex items-center">
                  <div className="pointer-events-none -ml-2 -mr-7 select-none">
                    <PillarIcon id={pillar.id} />
                  </div>
                  <h3 className="font-display relative z-10 m-0 text-[17px] sm:text-[18px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="font-body m-0 pl-5 text-[15px] leading-[1.8] text-[#686868]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          {/* Third Editorial Block Centred Below on Desktop */}
          {bottomPillar && (
            <div className="mt-14 md:mt-16 md:mx-auto md:max-w-[460px]">
              <article className="about-pillar relative pl-2 sm:pl-4">
                <div className="relative mb-4 flex items-center">
                  <div className="pointer-events-none -ml-2 -mr-7 select-none">
                    <PillarIcon id={bottomPillar.id} />
                  </div>
                  <h3 className="font-display relative z-10 m-0 text-[17px] sm:text-[18px] font-bold uppercase tracking-[0.2em] text-[#000000]">
                    {bottomPillar.title}
                  </h3>
                </div>
                <p className="font-body m-0 pl-5 text-[15px] leading-[1.8] text-[#686868]">
                  {bottomPillar.description}
                </p>
              </article>
            </div>
          )}
        </div>

        <GeometricDivider tone="light" className="my-16 sm:my-20" />

        {/* Education — Editorial Horizontal Rule Layout (No Card) */}
        <div className="about-edu-reveal mx-auto max-w-[820px]">
          <p className="font-mono-tech mb-5 text-center text-xs uppercase tracking-[0.26em] text-[#686868]">
            Education
          </p>

          <div className="border-t border-b border-[#BDBDBD] py-8 sm:py-9">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-display m-0 text-xl sm:text-2xl font-bold tracking-[-0.01em] text-[#000000]">
                  {aboutContent.education.degree}
                </h3>
                <p className="font-body mt-1.5 mb-0 text-[15px] sm:text-[16px] font-medium text-[#1A1A1A]">
                  {aboutContent.education.institution}
                </p>
              </div>
              <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1 pt-2 sm:pt-0">
                <span className="font-mono-tech text-xs sm:text-sm font-medium tracking-[0.12em] text-[#000000]">
                  {aboutContent.education.period}
                </span>
                <span className="font-mono-tech text-xs tracking-[0.08em] text-[#686868]">
                  GPA {aboutContent.education.gpa}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-[#686868]">
              <span className="font-display font-bold uppercase tracking-[0.14em] text-[#000000]">
                Core Focus:
              </span>
              {aboutContent.education.coursework.map((course, idx) => (
                <span key={course} className="inline-flex items-center gap-3">
                  <span>{course}</span>
                  {idx < aboutContent.education.coursework.length - 1 && (
                    <span aria-hidden="true" className="text-[#BDBDBD]">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
