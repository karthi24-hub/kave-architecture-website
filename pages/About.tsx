
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ShrinkingHeader from '../components/ShrinkingHeader';

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-text', {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        scrollTrigger: {
          trigger: '.reveal-trigger',
          start: 'top 80%',
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-24 pb-40">
      <ShrinkingHeader subtitle="Philosophy" title="Our Studio" />
      
      <div className="px-6 md:px-12 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32 reveal-trigger">
          <div className="md:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.5em] text-stone-400 reveal-text">Since 2012</h2>
          </div>
          <div className="md:col-span-8">
            <h3 className="text-4xl md:text-5xl font-serif italic mb-12 leading-tight reveal-text">
              We create architecture that feels less like a building and more like a sanctuary.
            </h3>
            <div className="space-y-8 text-lg font-light leading-relaxed text-stone-600 reveal-text">
              <p>
                KAVE DESIGN STUDIO was founded on the principle that spatial experiences profoundly impact human well-being. What started as a small boutique interior firm has evolved into a full-scale architectural collective.
              </p>
              <p>
                Our signature aesthetic is characterized by a "material honesty"—the use of raw stones, warm timbers, and textured plasters that age gracefully. We don't follow trends; we study the dialogue between site, light, and function.
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-[60vh] md:h-[80vh] mb-32 overflow-hidden bg-stone-200">
           <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1600" 
            alt="Kave Design Studio Workspace" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { title: 'Materiality', desc: 'Sourcing the finest textures that evoke emotion and connection.' },
            { title: 'Precision', desc: 'From 2D layouts to 3D walk-throughs, every millimeter matters.' },
            { title: 'Soul', desc: 'Designing with a focus on how people breathe, move, and exist within walls.' }
          ].map((v, i) => (
            <div key={i} className="space-y-4">
              <h4 className="text-xl font-serif italic text-stone-900">{v.title}</h4>
              <p className="text-sm leading-relaxed text-stone-500 uppercase tracking-wide">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
