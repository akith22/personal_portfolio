import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MonogramLogo from './MonogramLogo';
import { workExperience } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="surface-dark relative w-full overflow-hidden bg-[#1D1D1D] py-16 sm:py-20 lg:py-24 text-[#FFFFFF]"
    >
      {/* Oversized, Partially Cropped Low-Contrast Geometric AD Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 hidden -translate-y-1/2 select-none opacity-[0.06] md:block lg:-right-8"
      >
        <MonogramLogo
          variant="watermark"
          color="#FFFFFF"
          className="h-[260px] w-[390px] lg:h-[310px] lg:w-[465px]"
        />
      </div>

      <div className="editorial-container relative z-10">
        <div className="max-w-[780px]">
          <p className="exp-reveal font-mono-tech mb-3 text-xs uppercase tracking-[0.26em] text-[#B5B5B5]">
            Work Experience
          </p>

          <div className="exp-reveal flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h2
              id="experience-heading"
              className="font-display m-0 text-2xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-[#FFFFFF]"
            >
              {workExperience.company}
            </h2>
            <span className="font-mono-tech text-xs sm:text-[13px] tracking-[0.12em] text-[#B5B5B5]">
              {workExperience.period}
            </span>
          </div>

          <p className="exp-reveal font-display mt-2 text-sm sm:text-base font-medium tracking-[0.06em] text-[#D7D7D7]">
            {workExperience.role}
            <span className="mx-2.5 text-[#686868]">/</span>
            <span className="text-[#B5B5B5]">{workExperience.location}</span>
          </p>

          <p className="exp-reveal font-body mt-6 text-[15px] sm:text-[16px] leading-[1.8] text-[#B5B5B5]">
            {workExperience.summary}
          </p>

          {/* Smoothly Expandable Experience Details */}
          <div
            id="experience-details"
            className="experience-collapse"
            data-open={expanded ? 'true' : 'false'}
          >
            <div>
              <div className="mt-7 border-t border-white/12 pt-7">
                <p className="font-display mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFFFF]">
                  Key Responsibilities &amp; Engineering Scope
                </p>
                <ul className="m-0 list-none space-y-3 p-0">
                  {workExperience.highlights.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3.5 text-[15px] leading-[1.7] text-[#D7D7D7]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[10px] h-[2px] w-3.5 shrink-0 bg-[#FFFFFF]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <p className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.22em] text-[#B5B5B5]">
                    Core Stack &amp; Tooling
                  </p>
                  <p className="font-mono-tech m-0 text-xs sm:text-[13px] leading-relaxed text-[#FFFFFF] tracking-[0.04em]">
                    {workExperience.technologies.join('  ·  ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal | READ MORE | Interaction */}
          <div className="exp-reveal mt-8">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls="experience-details"
              className="flanked-action flanked-action-dark"
            >
              {expanded ? 'Read Less' : 'Read More'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
