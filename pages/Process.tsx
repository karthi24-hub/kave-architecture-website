
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ShrinkingHeader from '../components/ShrinkingHeader';

const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.step-reveal', {
        opacity: 0,
        y: 50,
        stagger: 0.3,
        duration: 1,
        scrollTrigger: {
          trigger: '.process-container',
          start: 'top 60%',
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    { 
      title: 'Inception', 
      desc: 'Deep-dive into client lifestyle, spatial requirements, and site context.',
      img: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      title: 'Ideation', 
      desc: 'Rough sketching, form exploration, and material mood-boarding.',
      img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      title: 'Resolution', 
      desc: 'Converting sketches into high-fidelity 3D models and visualization.',
      img: 'https://images.unsplash.com/photo-1558442074-3c19857bc1dc?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      title: 'Validation', 
      desc: 'Technical drawings, MEP, and structural engineering compliance.',
      img: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      title: 'Realization', 
      desc: 'On-site execution, interior styling, and final handover.',
      img: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1200'
    },
  ];

  return (
    <div ref={containerRef} className="pt-24 pb-40">
      <ShrinkingHeader subtitle="The Journey" title="Our Process" />
      
      <div className="px-6 md:px-12 max-w-screen-xl mx-auto mt-20 process-container">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-stone-200 hidden md:block" />
          
          <div className="space-y-32">
            {steps.map((s, idx) => (
              <div key={idx} className="step-reveal relative md:pl-20 flex flex-col md:flex-row gap-12 group">
                {/* Dot */}
                <div className="absolute left-[-2px] md:left-[3px] top-2 w-2 h-2 rounded-full bg-stone-900 hidden md:block" />
                
                <div className="md:w-1/3">
                  <span className="text-stone-300 font-serif text-6xl italic leading-none block mb-4">
                    0{idx + 1}
                  </span>
                  <h3 className="text-3xl font-serif font-medium">{s.title}</h3>
                </div>
                
                <div className="md:w-2/3">
                  <p className="text-xl font-light text-stone-500 leading-relaxed">
                    {s.desc}
                  </p>
                  <div className="mt-12 h-[300px] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 bg-stone-100">
                    <img 
                      src={s.img} 
                      alt={s.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Process;
