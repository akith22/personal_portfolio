import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import { achievements } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ach-row', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '.ach-list',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      aria-label="Achievements"
      className="w-full bg-[#F5F5F5] py-24 sm:py-28 lg:py-32 text-[#000000]"
    >
      <div className="editorial-container">
        <SectionHeading title="ACHIEVEMENTS" tone="light" />

        <div className="ach-list mx-auto mt-16 sm:mt-20 max-w-[920px] border-t border-[#BDBDBD]">
          {achievements.map((item, idx) => (
            <article
              key={item.id}
              className="ach-row group grid grid-cols-1 gap-4 border-b border-[#BDBDBD] py-9 sm:py-11 md:grid-cols-[130px_1fr_auto] md:items-baseline md:gap-8 transition-colors duration-250 hover:bg-[#000000]/[0.02]"
            >
              {/* Date & Index */}
              <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1">
                <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#000000]">
                  {item.date}
                </span>
                <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#686868]">
                  0{idx + 1}
                </span>
              </div>

              {/* Title, Event & Context */}
              <div>
                <h3 className="font-display m-0 text-xl sm:text-2xl font-bold tracking-[-0.01em] text-[#000000]">
                  {item.title}
                </h3>
                <p className="font-display mt-1.5 mb-0 text-sm sm:text-[15px] font-semibold tracking-[0.03em] text-[#1A1A1A]">
                  {item.event}
                </p>
                <p className="font-body mt-2 mb-0 text-[15px] leading-[1.7] text-[#686868]">
                  {item.organisation}
                </p>
              </div>

              {/* Location */}
              <div className="md:text-right">
                <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#686868]">
                  {item.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
