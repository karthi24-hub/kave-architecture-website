
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ShrinkingHeader from '../components/ShrinkingHeader';

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Global Background Grid Lines Animation
      gsap.from('.global-line', {
        scaleY: 0,
        opacity: 0,
        transformOrigin: "top",
        stagger: 0.1,
        duration: 2.5,
        ease: "power4.inOut"
      });

      // Individual Service Section Animations
      const sections = gsap.utils.toArray<HTMLElement>('.service-section');
      sections.forEach((section, i) => {
        const lines = section.querySelectorAll('.section-grid-line');
        const content = section.querySelector('.section-content');
        const techLabels = section.querySelectorAll('.tech-label');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        });

        tl.fromTo(lines, 
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.3, duration: 1.5, stagger: 0.1, ease: 'power3.inOut' }
        )
        .fromTo(content,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' },
          "-=0.8"
        )
        .fromTo(techLabels,
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 1, stagger: 0.2 },
          "-=1"
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const services = [
    { 
      name: 'Architecture Design', 
      desc: 'Structural narratives that harmonize with environment and emotion. We design for longevity and light.',
      category: 'PHASE 01 / STRUCTURAL',
      tech: ['1:100 SCALE', 'REVIT BIM', 'CLIMATE OPTIMIZED']
    },
    { 
      name: 'Interior Architecture', 
      desc: 'Curation of materials, textures, and custom furniture. Every detail is a dialogue between human and space.',
      category: 'PHASE 02 / CURATION',
      tech: ['MATERIAL HONESTY', 'BESPOKE JOINERY', 'TEXTURE LAB']
    },
    { 
      name: '2D Planning', 
      desc: 'Surgical precision in spatial layout. We optimize movement and functionality for effortless living.',
      category: 'PHASE 03 / DRAFTING',
      tech: ['SPATIAL FLOW', 'ZONING ANALYSIS', 'CAD PRECISION']
    },
    { 
      name: '3D Visualization', 
      desc: 'Atmospheric digital twins. We capture the weight of shadows and the warmth of light before execution.',
      category: 'PHASE 04 / DIGITAL',
      tech: ['UNREAL 5.4', 'PATH TRACING', 'PHOTOREALISM']
    },
    { 
      name: 'Virtual Walkthroughs', 
      desc: 'Cinematic experiences. Walk through your future sanctuary with absolute clarity and immersion.',
      category: 'PHASE 05 / INTERACTIVE',
      tech: ['VR READY', '4K RESOLUTION', 'DYNAMIC LIGHTING']
    },
    { 
      name: 'Project Execution', 
      desc: 'Site integrity and management. We bridge the gap between architectural vision and built reality.',
      category: 'PHASE 06 / REALIZATION',
      tech: ['ON-SITE SUPERVISION', 'QS AUDIT', 'TURNKEY']
    },
  ];

  return (
    <div ref={containerRef} className="pt-24 pb-40 relative overflow-hidden bg-[#F5F2ED]">
      {/* Global Architectural Grid Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 flex justify-between px-6 md:px-24">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="global-line w-[1px] h-full bg-stone-300/30" />
        ))}
      </div>

      <div className="relative z-10">
        <ShrinkingHeader subtitle="Disciplines & Depth" title="Expertise" />
        
        <div className="max-w-screen-2xl mx-auto mt-20">
          {services.map((s, idx) => (
            <section 
              key={idx} 
              className={`service-section relative py-40 px-6 md:px-12 border-b border-stone-200/50 group overflow-hidden ${
                idx % 2 === 1 ? 'bg-stone-100/40' : 'bg-transparent'
              }`}
            >
              {/* Localized Grid Lines for each service */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="section-grid-line absolute top-1/4 left-0 w-full h-[1px] bg-stone-900 origin-left" />
                <div className="section-grid-line absolute bottom-1/4 left-0 w-full h-[1px] bg-stone-900 origin-left" />
                <div className="section-grid-line absolute left-1/3 top-0 h-full w-[1px] bg-stone-900 origin-top opacity-10" />
              </div>

              {/* Technical Labels */}
              <div className="absolute top-8 left-12 flex flex-col gap-2">
                {s.tech.map((t, i) => (
                  <span key={i} className="tech-label text-[8px] uppercase tracking-[0.4em] text-stone-400 font-bold whitespace-nowrap">
                    • {t}
                  </span>
                ))}
              </div>

              <div className="section-content relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
                <div className="md:col-span-3">
                  <span className="text-stone-300 font-serif text-[15vw] md:text-[10vw] leading-none italic opacity-40 group-hover:opacity-100 group-hover:text-stone-900 transition-all duration-1000 select-none">
                    0{idx + 1}
                  </span>
                </div>

                <div className="md:col-span-9 space-y-8">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                    <span className="text-[10px] uppercase tracking-[0.6em] text-stone-500 font-bold bg-[#F5F2ED] px-3 py-1 self-start">
                      {s.category}
                    </span>
                  </div>
                  
                  <h3 className="text-5xl md:text-9xl font-serif italic leading-none text-stone-900 tracking-tighter group-hover:pl-8 transition-all duration-1000">
                    {s.name}
                  </h3>
                  
                  <p className="text-xl md:text-3xl font-light text-stone-600 max-w-3xl leading-relaxed">
                    {s.desc}
                  </p>

                  <div className="pt-12 flex items-center gap-8">
                    <button className="text-[10px] uppercase tracking-[0.5em] font-bold text-stone-900 border-b-2 border-stone-900 pb-2 hover:text-stone-400 hover:border-stone-400 transition-all duration-500">
                      View Project Scope
                    </button>
                    <div className="flex-1 h-[1px] bg-stone-200" />
                    <span className="text-[10px] text-stone-300 tracking-widest hidden md:block">COORDS: {idx+1}.{idx*12} / {idx*5}</span>
                  </div>
                </div>
              </div>

              {/* Decorative Corner Markings */}
              <div className="absolute bottom-4 right-4 text-[9px] text-stone-300 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                KAVE STUDIO / SPEC-ID: {Math.random().toString(36).substring(7).toUpperCase()}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Philosophy Section Integration */}
      <section className="mt-60 px-6 max-w-screen-2xl mx-auto py-40 border-t border-stone-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
           <div className="space-y-12">
              <span className="text-[10px] uppercase tracking-[0.6em] text-stone-400 block mb-6">Manifesto</span>
              <h2 className="text-5xl md:text-7xl font-serif italic text-stone-900">Architecture is the silence between stones.</h2>
              <p className="text-stone-500 text-xl font-light leading-relaxed max-w-lg">
                Our services are not tasks; they are chapters of a larger narrative. Every plan we draft and every beam we place is dedicated to the human experience of space.
              </p>
           </div>
           <div className="relative aspect-video bg-stone-200 overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
                alt="Architectural Abstract"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <button className="px-10 py-4 bg-stone-900 text-[#F5F2ED] text-[10px] uppercase tracking-[0.4em] font-bold">The Vision</button>
              </div>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="mt-40 px-6 text-center max-w-4xl mx-auto pb-40">
        <h2 className="text-4xl md:text-6xl font-serif italic text-stone-900 leading-tight mb-20">
          Ready to translate your vision into structured reality?
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <button className="px-16 py-7 bg-stone-900 text-[#F5F2ED] text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-700 transition-all duration-700 shadow-2xl">
            Book a Design Consult
          </button>
          <button className="px-16 py-7 border border-stone-900 text-stone-900 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-900 hover:text-[#F5F2ED] transition-all duration-700">
            Download Service Deck
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
