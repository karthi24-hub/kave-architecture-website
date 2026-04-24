
import React, { useLayoutEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import ShrinkingHeader from '../components/ShrinkingHeader';

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 2.5 } });

      tl.fromTo(heroImgRef.current,
        { scale: 1.25, filter: 'brightness(0.2) saturate(0.5)' },
        { scale: 1, filter: 'brightness(0.6) saturate(1)', duration: 4 }
      )
        .fromTo(heroTextRef.current?.querySelectorAll('.reveal'),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.3 },
          "-=3"
        );

      // Manifesto reveal
      gsap.from(manifestoRef.current?.querySelectorAll('.manifesto-line'), {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1.5,
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: "top 75%",
        }
      });

      // Split Section Image reveal
      gsap.from(".reveal-img", {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.8,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: ".reveal-img",
          start: "top 80%",
        }
      });

      // Sector cards stagger
      gsap.from(".sector-card", {
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        scrollTrigger: {
          trigger: ".sectors-grid",
          start: "top 85%",
        }
      });

      // New Premium Services Animation
      const serviceBlocks = gsap.utils.toArray<HTMLElement>('.service-block');
      serviceBlocks.forEach((block) => {
        gsap.from(block.querySelector('.service-content'), {
          x: -50,
          opacity: 0,
          duration: 1.5,
          scrollTrigger: {
            trigger: block,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });
        gsap.from(block.querySelector('.service-image'), {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: block,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // Showcase "Step" Animations
      const showcaseItems = gsap.utils.toArray<HTMLElement>('.showcase-item');
      showcaseItems.forEach((item, i) => {
        gsap.from(item, {
          y: 150,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            end: "top 60%",
            scrub: 1,
          }
        });
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const showcaseProjects = [
    { title: 'The Clay Residence', cat: 'Residential — Selection', img: '1600585154340-be6199fbfd00', size: 'large' },
    { title: 'Obsidian Tower', cat: 'Commercial — Elite', img: '1486406146926-c627a92ad1ab', size: 'small' },
    { title: 'Terra Villa', cat: 'Private Estate', img: '1600607687644-c7171b42498f', size: 'medium' },
    { title: 'Minimalist Loft', cat: 'Interior Narrative', img: '1613545325278-f24b0cae1224', size: 'large' },
    { title: 'Concrete Garden', cat: 'Landscape Art', img: '1449156001446-d4196b498005', size: 'small' },
  ];

  const premiumServices = [
    {
      id: '01',
      title: 'Architectural Vision',
      desc: 'Form follows emotion. We design structures that harmonize with the environment while pushing technical boundaries.',
      img: 'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: '02',
      title: 'Interior Narrative',
      desc: 'A curated journey of materiality. We select textures and furniture that breathe life and luxury into every room.',
      img: 'https://images.unsplash.com/photo-1616486341351-7efc464e83c7?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: '03',
      title: '3D Walkthroughs',
      desc: 'Step into the future. Our hyper-realistic visualizations provide absolute clarity before a single stone is laid.',
      img: 'https://images.unsplash.com/photo-1518005020250-685949320968?auto=format&fit=crop&q=80&w=1200'
    },
    {
      id: '04',
      title: 'Project Realization',
      desc: 'Seamless execution. From 2D floor planning to final construction, our oversight ensures surgical precision.',
      img: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1200'
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-950">
        <img
          ref={heroImgRef}
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2400"
          alt="Luxury Architecture and Interior Design"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950/60" />

        <div ref={heroTextRef} className="relative z-10 text-center px-6 max-w-5xl">
          <div className="overflow-hidden mb-2">
            <span className="reveal inline-block text-[10px] uppercase tracking-[0.8em] text-stone-300/80 font-bold mb-4">
              Premium Architecture Studio
            </span>
          </div>
          <div className="overflow-hidden">
            <h1 className="reveal text-[10vw] md:text-[8vw] font-serif italic text-[#F5F2ED] leading-[0.9] mb-8">
              Architectural <br />Excellence.
            </h1>
          </div>
          <div className="overflow-hidden">
            <p className="reveal text-xs md:text-lg text-stone-300 uppercase tracking-[0.4em] max-w-4xl mx-auto font-light leading-relaxed">
              Bespoke Interior Design & High-End Construction Studio for Luxury Residential and Commercial Spaces.
            </p>
          </div>
          <div className="overflow-hidden mt-16">
            <Link
              to="/projects"
              className="reveal inline-block px-14 py-5 border border-stone-400 text-stone-200 text-[10px] uppercase tracking-[0.5em] hover:bg-[#F5F2ED] hover:text-stone-950 transition-all duration-700 backdrop-blur-sm"
            >
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section ref={manifestoRef} className="py-40 px-6 md:px-12 bg-stone-900 text-[#F5F2ED]">
        <div className="max-w-screen-xl mx-auto text-center">
          <span className="text-[10px] uppercase tracking-[0.5em] text-stone-500 block mb-12 manifesto-line">Our Core Value</span>
          <h2 className="text-4xl md:text-6xl font-serif italic leading-tight manifesto-line">
            "Transforming visionary concepts into award-winning architectural realities through precision engineering and artistic curation."
          </h2>
          <div className="mt-16 manifesto-line">
            <Link to="/about" className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-stone-700 pb-2 hover:text-stone-400 transition-all">
              The Philosophy
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section - 'Materiality' with enhanced effect */}
      <div className="materiality-header-wrapper">
        <ShrinkingHeader subtitle="Design Ethos" title="Materiality" />
      </div>

      <section className="px-6 md:px-12 py-32 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative group overflow-hidden aspect-[3/4] reveal-img">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
              alt="Sophisticated Interior Design"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2.5s] scale-105 group-hover:scale-100"
            />
          </div>
          <div className="space-y-12">
            <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400">Expert Architectural Thinking</span>
            <h3 className="text-5xl md:text-6xl font-serif italic leading-tight text-stone-900">
              Honest materials. <br />Intentional light.
            </h3>
            <p className="text-stone-600 leading-loose text-xl font-light max-w-lg">
              At Kave Design Studio, our practice is rooted in the dialogue between the raw and the refined. We explore the structural honesty of concrete, the warmth of reclaimed timber, and the dynamic presence of natural light.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-stone-200">
              <div>
                <h4 className="text-sm uppercase tracking-widest font-bold mb-2">Spatial Clarity</h4>
                <p className="text-xs text-stone-500 leading-relaxed uppercase">Eliminating the unnecessary to reveal the essential.</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-widest font-bold mb-2">Precision Craft</h4>
                <p className="text-xs text-stone-500 leading-relaxed uppercase">Details that speak of excellence and structural integrity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW PREMIUM SERVICES SECTION - EDITORIAL REVEAL */}
      <section ref={servicesRef} className="py-40 bg-stone-50 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="mb-32">
            <span className="text-[10px] uppercase tracking-[0.6em] text-stone-400 block mb-6">Expertise</span>
            <h2 className="text-5xl md:text-8xl font-serif italic leading-tight text-stone-900">Core Disciplines.</h2>
          </div>

          <div className="space-y-40">
            {premiumServices.map((service, i) => (
              <div key={i} className="service-block grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className={`service-content col-span-1 md:col-span-5 ${i % 2 === 1 ? 'md:order-last' : ''}`}>
                  <span className="text-xs font-serif italic text-stone-300 block mb-6">{service.id}</span>
                  <h3 className="text-4xl md:text-6xl font-serif italic mb-8 hover:pl-4 transition-all duration-700 cursor-default">
                    {service.title}
                  </h3>
                  <p className="text-stone-500 text-lg font-light leading-relaxed mb-12 max-w-md">
                    {service.desc}
                  </p>
                  <Link to="/services" className="text-[10px] uppercase tracking-[0.4em] font-bold border-b-2 border-stone-900 pb-2 hover:text-stone-400 hover:border-stone-400 transition-all">
                    View Specifications
                  </Link>
                </div>

                <div className="service-image col-span-1 md:col-span-7 relative aspect-[16/9] overflow-hidden bg-stone-200">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s] scale-110 hover:scale-100"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors of Expertise */}
      <section className="bg-[#1A1A1A] py-40 border-b border-stone-800 text-[#F5F2ED]">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-xl text-left">
              <span className="text-[10px] uppercase tracking-[0.5em] text-stone-600 block mb-6">Industry Scope</span>
              <h2 className="text-5xl md:text-7xl font-serif italic">Global Sectors.</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sectors-grid">
            {[
              { title: 'Public & Institutional', desc: 'Crafting monuments for the collective that harmonize with civic history and future.' },
              { title: 'Bespoke Retail', desc: 'Engineering luxury brand narratives through tactile spaces and cinematic lighting.' },
              { title: 'Urban Masterplanning', desc: 'Reimagining city-scale interactions through the lens of architectural precision.' }
            ].map((sector, i) => (
              <div key={i} className="sector-card group p-12 bg-stone-900 border border-stone-800 hover:border-stone-400 transition-all duration-700">
                <span className="text-stone-700 font-serif text-3xl italic block mb-8">0{i + 1}</span>
                <h4 className="text-2xl font-serif italic mb-4">{sector.title}</h4>
                <p className="text-stone-500 font-light leading-relaxed mb-8">{sector.desc}</p>
                <div className="h-[1px] w-full bg-stone-800 group-hover:bg-stone-400 transition-colors duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section ref={showcaseRef} className="bg-stone-950 text-[#F5F2ED] py-40 relative">
        <div className="px-6 md:px-12 max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
            <div className="max-w-2xl">
              <span className="text-[10px] uppercase tracking-[0.5em] text-stone-600 block mb-8">Selected Portfolio</span>
              <h2 className="text-6xl md:text-8xl font-serif leading-tight">Featured<br /><span className="italic">Works.</span></h2>
            </div>
            <Link to="/projects" className="text-[10px] uppercase tracking-[0.3em] border border-stone-800 px-12 py-5 hover:bg-[#F5F2ED] hover:text-stone-950 transition-all duration-700">
              View All Projects
            </Link>
          </div>

          <div className="relative">
            {showcaseProjects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              const sizeClasses = {
                large: 'w-full md:w-[70%]',
                medium: 'w-full md:w-[50%]',
                small: 'w-full md:w-[40%]',
              };
              const alignment = isEven ? 'justify-start' : 'justify-end';
              const marginTop = idx === 0 ? 'mt-0' : '-mt-16 md:-mt-32';

              return (
                <div
                  key={idx}
                  className={`showcase-item flex ${alignment} ${marginTop} relative z-10 mb-40 md:mb-64`}
                >
                  <div
                    onClick={() => navigate('/projects', { state: { projectTitle: project.title } })}
                    className={`${sizeClasses[project.size as keyof typeof sizeClasses]} group cursor-pointer`}
                  >
                    <div className="aspect-[16/10] overflow-hidden mb-10 bg-stone-900 shadow-2xl">
                      <img
                        src={`https://images.unsplash.com/photo-${project.img}?auto=format&fit=crop&q=80&w=1600`}
                        alt={project.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[2s]"
                      />
                    </div>
                    <div className="flex justify-between items-baseline px-2">
                      <div>
                        <h4 className="text-2xl md:text-4xl font-serif mb-2">{project.title}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">{project.cat}</p>
                      </div>
                      <span className="text-stone-500 font-serif italic text-sm group-hover:text-white transition-colors">Case Study</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute top-[20%] right-0 pointer-events-none opacity-[0.03] select-none hidden lg:block">
          <h2 className="text-[30vw] font-serif italic text-[#F5F2ED] leading-none">BUILD</h2>
        </div>
      </section>

      {/* Collective Section */}
      <section className="py-40 px-6 md:px-12 bg-[#F5F2ED]">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
          <div className="md:col-span-5 space-y-8">
            <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400 block mb-4">The Collective Studio</span>
            <h2 className="text-5xl font-serif italic text-stone-900">Unified Architectural Excellence.</h2>
            <p className="text-stone-600 font-light text-lg leading-relaxed">
              Kave is not just a studio; it is a collaborative platform where architects, interior designers, and master engineers converge to solve complex spatial challenges. Our collective approach ensures that every project is balanced between technical brilliance and aesthetic grace.
            </p>
            <div className="pt-8">
              <ul className="space-y-4 text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400">
                <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span> Architectural Design</li>
                <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span> Interior Architecture</li>
                <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span> Landscape Narrative</li>
                <li className="flex items-center gap-4"><span className="w-1.5 h-1.5 rounded-full bg-stone-900"></span> Structural Engineering</li>
              </ul>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="grid grid-cols-2 gap-8">
              <div className="aspect-square bg-stone-200 overflow-hidden reveal-img">
                <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale" />
              </div>
              <div className="aspect-square bg-stone-200 overflow-hidden mt-12 reveal-img">
                <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-stone-950">
        <img
          src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=2400"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          alt="Bespoke Architecture Studio"
        />
        <div className="relative z-10 text-center px-6">
          <h2 className="text-5xl md:text-8xl font-serif italic text-[#F5F2ED] mb-12">Your space, <br />redefined.</h2>
          <p className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light tracking-wide uppercase">
            Start your design journey with us today.
          </p>
          <Link
            to="/contact"
            className="inline-block px-16 py-7 bg-[#F5F2ED] text-stone-950 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-300 transition-all shadow-2xl"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
