
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power3.out'
      });
    };

    const handleMouseEnter = () => {
      gsap.to(cursor, { scale: 3, backgroundColor: 'rgba(26, 26, 26, 0.1)', duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: 'rgba(26, 26, 26, 0.4)', duration: 0.3 });
    };

    window.addEventListener('mousemove', moveCursor);
    
    const interactives = document.querySelectorAll('a, button, .hover-target');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <div 
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 bg-stone-900/40 rounded-full pointer-events-none z-[9999] -ml-2 -mt-2 hidden md:block mix-blend-difference"
    />
  );
};

export default CustomCursor;
