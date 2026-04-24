import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ShrinkingHeaderProps {
  title: string;
  subtitle?: string;
}

const ShrinkingHeader: React.FC<ShrinkingHeaderProps> = ({ title, subtitle }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Main Title Animation: Shrinking, Letter-spacing adjustment, and Blur to Sharp transition
      gsap.fromTo(textRef.current,
        {
          fontSize: '18vw',
          opacity: 0,
          letterSpacing: '0.2em',
          filter: 'blur(20px)',
          y: 100
        },
        {
          fontSize: '6vw',
          opacity: 1,
          letterSpacing: '-0.02em',
          filter: 'blur(0px)',
          y: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 95%',
            end: 'top 20%',
            scrub: 1.5,
          }
        }
      );

      // Subtitle Fade/Slide
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: true
            }
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-20 md:py-40 flex flex-col items-center justify-center text-center overflow-hidden bg-transparent">
      {subtitle && (
        <span
          ref={subtitleRef}
          className="text-[10px] uppercase tracking-[0.8em] text-stone-400 mb-12 block font-bold"
        >
          {subtitle}
        </span>
      )}
      <h2
        ref={textRef}
        className="font-serif italic font-light whitespace-nowrap leading-none select-none text-stone-900 will-change-transform"
      >
        {title}
      </h2>
    </div>
  );
};

export default ShrinkingHeader;
