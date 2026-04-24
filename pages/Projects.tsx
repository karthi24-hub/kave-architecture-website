
import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ShrinkingHeader from '../components/ShrinkingHeader';
import { ArrowLeft, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  cat: string;
  img: string;
  spec: string;
  coords: string;
  client: {
    name: string;
    location: string;
    year: string;
    service: string;
  };
  details: string[];
  gallery: string[];
}

const PROJECTS_DATA: Project[] = [
  {
    title: 'The Clay Residence',
    cat: 'Residential',
    img: '1600585154340-be6199fbfd00',
    spec: '2400 sq.ft / 2023',
    coords: '25.2048° N, 55.2708° E',
    client: {
      name: 'Aditya & Meera',
      location: 'Bangalore, India',
      year: '2023',
      service: 'Full-Scale Architecture'
    },
    details: [
      'Passive Cooling: Natural cross-ventilation system integrated into the central atrium.',
      'Materiality: Hand-pressed territorial clay bricks sourced from local kilns.',
      'Energy: 100% solar-powered utility system with battery storage backup.',
      'Landscape: Xeriscaped internal courtyards with native drought-resistant flora.',
      'Smart Tech: Integrated KNX automation for lighting and climate modulation.',
      'Sustainability: Greywater recycling system for landscape irrigation.'
    ],
    gallery: [
      '1600210492486-724fe5c67fb0',
      '1600607687920-4e2a12cf1a50',
      '1600607687644-c7171b42498f',
      '1600585154546-243e8d781b0a',
      '1600566404141-474c521a3952',
      '1449156001446-d4196b498005'
    ]
  },
  {
    title: 'Obsidian Tower',
    cat: 'Commercial',
    img: '1486406146926-c627a92ad1ab',
    spec: '45,000 sq.ft / 2024',
    coords: '25.0719° N, 55.1387° E',
    client: {
      name: 'Nexus Ventures',
      location: 'Dubai, UAE',
      year: '2024',
      service: 'Structural Design & Interior'
    },
    details: [
      'Glass: High-performance low-E double glazed facade for heat reduction.',
      'Structure: Post-tensioned concrete slabs for maximum floor plate flexibility.',
      'Innovation: Vertical AI-driven elevator systems for optimized traffic.',
      'Lighting: Dynamically adjusted circadian rhythm based internal lighting.',
      'Social: Double-height sky gardens on every 5th executive level.',
      'Cert: LEED Platinum candidate for commercial excellence.'
    ],
    gallery: [
      '1486325212027-82697a233d7a',
      '1554435493-2f8d22960c91',
      '1497366754035-f200968a6e72',
      '1497366811353-6870744d04b2',
      '1431620828582-04874c4363f8',
      '1486406146926-c627a92ad1ab'
    ]
  },
  {
    title: 'Minimalist Loft',
    cat: 'Interior',
    img: '1613545325278-f24b0cae1224',
    spec: '1,200 sq.ft / 2022',
    coords: '25.1972° N, 55.2744° E',
    client: {
      name: 'Sarah Jenkins',
      location: 'London, UK',
      year: '2022',
      service: 'Interior Architecture'
    },
    details: [
      'Flooring: Micro-cement seamless flooring throughout the living spaces.',
      'Furniture: Custom-designed modular walnut cabinetry and storage.',
      'Art: Integrated museum-grade gallery lighting for the main hallway.',
      'Acoustics: Hidden perforated wood panels for sonic optimization.',
      'Kitchen: Monolithic black marble island with concealed appliances.',
      'Sanitary: Custom cast concrete basins and rain shower systems.'
    ],
    gallery: [
      '1613545325254-8e7f1395568a',
      '1613490493576-7fde63acd811',
      '1618221195710-dd6b41faaea6',
      '1616489940347-109115169a97',
      '1615529328219-e88c4d115c17',
      '1613545325278-f24b0cae1224'
    ]
  },
  {
    title: 'Concrete Garden',
    cat: 'Landscape',
    img: '1449156001446-d4196b498005',
    spec: 'Landscape Art / 2023',
    coords: '25.1264° N, 55.1912° E',
    client: {
      name: 'Public Works Dept',
      location: 'Munich, Germany',
      year: '2023',
      service: 'Public Realm Design'
    },
    details: [
      'Paving: Large format pre-cast concrete slabs with moss-filled joints.',
      'Water: Interactive reflecting pools with kinetic sculpture elements.',
      'Flora: Multi-layered woodland planting scheme for urban cooling.',
      'Benches: Sculptural cast stone seating with integrated LED strips.',
      'Bridge: Lightweight oxidized steel pedestrian walkway.',
      'Drainage: Sustainable Urban Drainage Systems (SUDS) design.'
    ],
    gallery: [
      '1502082553245-91153287a70a',
      '1555854816-2097a8dd330f',
      '1501183007986-d0d080b147f9',
      '1518005020252-229910d9beee',
      '1511216335778-7cb8f49fa7a3',
      '1449156001446-d4196b498005'
    ]
  },
  {
    title: 'Terra Villa',
    cat: 'Residential',
    img: '1600607687644-c7171b42498f',
    spec: '3,800 sq.ft / 2024',
    coords: '25.0412° N, 55.2289° E',
    client: {
      name: 'Rohan Malhotra',
      location: 'Mumbai, India',
      year: '2024',
      service: 'Turnkey Luxury Residential'
    },
    details: [
      'Façade: Rammed earth walling for thermal mass and aesthetic texture.',
      'Roof: Green roof system with herb garden and relaxation deck.',
      'Entry: 15-foot pivoting teak wood main entrance door.',
      'Floors: Handmade encaustic cement tiles for the verandah.',
      'Deck: Reclaimed weather-resistant ironwood outdoor decking.',
      'Windows: Slim-profile thermal break aluminum glazing systems.'
    ],
    gallery: [
      '1600210491867-6885260a3d75',
      '1600210492493-1940e0872681',
      '1600607687920-4e2a12cf1a50',
      '1600210491874-9d41d1d86d5e',
      '1484154218962-a197022b5858',
      '1600607687644-c7171b42498f'
    ]
  },
];

const getImageUrl = (img: string, width = 1600) => {
  if (!img) return '';
  if (img.startsWith('data:image') || img.startsWith('http')) return img;
  return `https://images.unsplash.com/photo-${img}?auto=format&fit=crop&q=80&w=${width}`;
};

const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const location = useLocation();

  // Handle direct navigation from Home page featured works
  useEffect(() => {
    const state = location.state as { projectTitle?: string } | null;
    if (state?.projectTitle) {
      const project = PROJECTS_DATA.find(p => p.title === state.projectTitle);
      if (project) {
        setSelectedProject(project);
      }
    }
  }, [location]);

  // Use useLayoutEffect for GSAP setup to match the DOM lifecycle properly
  useLayoutEffect(() => {
    // We keep the main GSAP timeline active but pause it or hide its results if detail is open
    // However, GSAP Context handles cleanup beautifully.
    const ctx = gsap.context(() => {
      if (scrollSectionRef.current) {
        const sections = gsap.utils.toArray<HTMLElement>('.project-card');

        if (sections.length > 0) {
          gsap.to(sections, {
            xPercent: -100 * (sections.length - 1),
            ease: "none",
            scrollTrigger: {
              trigger: scrollSectionRef.current,
              pin: true,
              scrub: 1,
              snap: sections.length > 1 ? 1 / (sections.length - 1) : 0,
              end: () => {
                const width = scrollSectionRef.current?.offsetWidth || window.innerWidth;
                return "+=" + (width * (sections.length * 0.8));
              },
              invalidateOnRefresh: true,
            }
          });
        }
      }

      // Background animations
      gsap.from('.drafting-line', {
        scaleX: 0,
        opacity: 0,
        stagger: 0.1,
        duration: 2,
        ease: "power4.inOut"
      });

      gsap.to('.tech-marker', {
        y: -20,
        opacity: 0.4,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5
      });
    }, containerRef);

    return () => ctx.revert();
  }, []); // Only run on mount. Reverting correctly handles unmounts.

  // Separate effect for the detail view animation
  useEffect(() => {
    if (selectedProject && detailRef.current) {
      window.scrollTo(0, 0);
      document.body.style.overflow = 'hidden';

      const ctx = gsap.context(() => {
        // Entrance animation for the detail section
        gsap.from(detailRef.current, {
          xPercent: 100,
          duration: 0.8,
          ease: "power4.out"
        });

        gsap.from('.gallery-item', {
          y: 50,
          opacity: 0,
          stagger: 0.05,
          duration: 1,
          delay: 0.4,
          ease: "power3.out"
        });

        gsap.from('.sidebar-animate', {
          x: -30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          delay: 0.6,
          ease: "power2.out"
        });
      }, detailRef);

      return () => {
        ctx.revert();
        document.body.style.overflow = 'unset';
      };
    }
  }, [selectedProject]);

  return (
    <div ref={containerRef} className="bg-[#F5F2ED] relative overflow-hidden min-h-screen">

      {/* 
          Instead of unmounting the main view, we keep it rendered.
          This prevents ScrollTrigger from breaking or 'losing' its pinned targets.
          We just cover it with the detail view when selected.
      */}
      <div className={`pt-24 transition-opacity duration-500 ${selectedProject ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>

        {/* Background Architectural Drafting Elements */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="drafting-line absolute top-1/4 left-0 w-full h-[1px] bg-stone-300/40 origin-left" />
          <div className="drafting-line absolute top-3/4 left-0 w-full h-[1px] bg-stone-300/40 origin-left" />
          <div className="absolute top-[15%] left-10 tech-marker text-[8px] uppercase tracking-widest text-stone-400 font-bold select-none">
            KAVE_SPEC_09 // SCALE 1:500
          </div>
          <div className="absolute bottom-[10%] right-20 tech-marker text-[8px] uppercase tracking-widest text-stone-400 font-bold select-none">
            ARCHITECTURAL_VOID // 0.2241
          </div>
          <div className="flex justify-between px-12 h-full w-full opacity-20">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="w-[1px] h-full bg-stone-400/30" />
            ))}
          </div>
        </div>

        <div className="relative z-10 pb-10">
          <ShrinkingHeader subtitle="Portfolio" title="Selected Works" />
        </div>

        <div ref={scrollSectionRef} className="h-screen w-full flex items-center overflow-hidden">
          <div className="flex h-[80vh]">
            {PROJECTS_DATA.map((p, idx) => (
              <div
                key={`${p.title}-${idx}`}
                className="project-card flex-shrink-0 w-screen px-6 md:px-24 flex flex-col md:flex-row items-center gap-16 relative"
              >
                <div className="absolute top-0 right-32 text-[10px] text-stone-300 font-mono hidden md:block select-none italic">
                  {p.coords}
                </div>

                <div
                  onClick={() => setSelectedProject(p)}
                  className="relative w-full md:w-3/5 h-[50vh] md:h-[70vh] overflow-hidden group shadow-2xl bg-stone-200 cursor-pointer"
                >
                  <img
                    src={getImageUrl(p.img)}
                    alt={p.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] scale-110 group-hover:scale-100"
                  />
                  <div className="absolute bottom-6 left-6 text-white text-[9px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-stone-900/40 backdrop-blur-sm px-4 py-2">
                    View full case study
                  </div>
                </div>

                <div className="w-full md:w-2/5 space-y-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="text-[9px] uppercase tracking-[0.6em] text-stone-400 font-bold">{p.cat}</span>
                      <div className="h-[1px] w-12 bg-stone-300" />
                      <span className="text-[9px] uppercase tracking-[0.4em] text-stone-500">{p.spec}</span>
                    </div>
                    <h3
                      onClick={() => setSelectedProject(p)}
                      className="text-5xl md:text-8xl font-serif italic text-stone-900 leading-[0.9] tracking-tighter cursor-pointer hover:text-stone-600 transition-colors"
                    >
                      {(p.title || '').split(' ').map((word, i) => (
                        <span key={i} className="block">{word}</span>
                      ))}
                    </h3>
                  </div>
                  <p className="text-stone-500 font-light text-lg md:text-xl max-w-sm leading-relaxed border-l-2 border-stone-200 pl-8">
                    A deep exploration of materiality and form, creating a rhythmic dialogue between the interior sanctuary and the external landscape.
                  </p>
                  <div className="flex items-center gap-8 pt-6">
                    <button
                      onClick={() => setSelectedProject(p)}
                      className="text-[10px] uppercase tracking-[0.5em] font-bold text-stone-900 border-b-2 border-stone-900 pb-2 hover:text-stone-400 hover:border-stone-400 transition-all duration-500"
                    >
                      Discover Narrative
                    </button>
                    <span className="text-[12px] font-serif italic text-stone-300">0{idx + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Blueprint footer */}
        <section className="py-60 px-6 md:px-12 bg-[#1A1A1A] text-[#F5F2ED] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="grid grid-cols-12 h-full w-full">
              {[...Array(12)].map((_, i) => <div key={i} className="border-r border-white/20 h-full" />)}
            </div>
          </div>
          <div className="max-w-screen-xl mx-auto text-center relative z-10">
            <span className="text-[10px] uppercase tracking-[0.8em] text-stone-500 block mb-12">Next Step</span>
            <h2 className="text-6xl md:text-9xl font-serif italic mb-16 leading-none">Your turn <br />to build.</h2>
            <p className="text-xl text-stone-400 max-w-2xl mx-auto mb-16 font-light leading-relaxed">
              Every project we take on is unique. We don't believe in templated architecture. Let's discuss your specific needs and create something timeless.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <a href="#/contact" className="px-16 py-7 bg-[#F5F2ED] text-stone-900 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-300 transition-all shadow-2xl">
                Start a Project
              </a>
              <button className="px-16 py-7 border border-stone-700 text-[#F5F2ED] text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-800 transition-all">
                Request Studio Brochure
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* 
          Project Detail Section 
          We render this conditionally but it's an overlay.
      */}
      {selectedProject && (
        <section
          ref={detailRef}
          className="fixed inset-0 z-[110] bg-[#F5F2ED] overflow-y-auto scroll-smooth"
        >
          <div className="flex flex-col md:flex-row min-h-screen">

            <aside className="w-full md:w-[450px] h-auto md:h-screen md:sticky md:top-0 bg-stone-900 text-[#F5F2ED] p-12 md:p-16 flex flex-col justify-between z-20">
              <div className="sidebar-animate">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] mb-20 hover:text-stone-400 transition-colors"
                >
                  <ArrowLeft size={16} /> Back to Works
                </button>

                <div className="space-y-16">
                  <div className="space-y-2 sidebar-animate">
                    <span className="text-[9px] uppercase tracking-[0.6em] text-stone-500 block">Commissioned By</span>
                    <h2 className="text-4xl font-serif italic text-white">{selectedProject.client.name}</h2>
                    <p className="text-sm font-light text-stone-400">{selectedProject.client.location} / {selectedProject.client.year}</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-500 pt-6 px-4 py-2 border border-stone-800 inline-block">
                      {selectedProject.client.service}
                    </p>
                  </div>

                  <div className="space-y-8 sidebar-animate">
                    <span className="text-[9px] uppercase tracking-[0.6em] text-stone-500 block">Design Narrative</span>
                    <div className="space-y-8">
                      {(selectedProject.details || []).map((point, i) => (
                        <div key={i} className="flex gap-6 group border-l border-stone-800 pl-6 py-1">
                          <span className="text-[10px] font-mono text-stone-600">0{i + 1}</span>
                          <p className="text-sm font-light leading-relaxed text-stone-400 group-hover:text-stone-200 transition-colors">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-20 border-t border-stone-800 opacity-30 sidebar-animate">
                <p className="text-[9px] font-mono uppercase tracking-widest italic">
                  ARCH_REF: {(selectedProject.title || '').toUpperCase().slice(0, 4)} // {selectedProject.spec}
                </p>
              </div>
            </aside>

            <main className="flex-1 p-6 md:p-12 lg:p-20 space-y-24">
              <div className="space-y-6 max-w-5xl py-10">
                <span className="text-[10px] uppercase tracking-[1em] text-stone-400 block mb-4">{selectedProject.cat} // SELECTION</span>
                <h1 className="text-6xl md:text-[11rem] font-serif italic text-stone-950 leading-[0.75] tracking-tighter">
                  {selectedProject.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12">
                <div className="gallery-item md:col-span-12 h-[60vh] md:h-[85vh] overflow-hidden bg-stone-200 group relative">
                  <img
                    src={getImageUrl(selectedProject.img, 2000)}
                    className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-105"
                    alt="Main view"
                  />
                </div>

                <div className="gallery-item md:col-span-7 h-[50vh] md:h-[70vh] overflow-hidden bg-stone-200 mt-12">
                  <img
                    src={getImageUrl(selectedProject.gallery[0], 1400)}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s]"
                    alt="Detail 1"
                  />
                </div>
                <div className="gallery-item md:col-span-5 h-[40vh] md:h-[60vh] overflow-hidden bg-stone-200 md:self-end">
                  <img
                    src={getImageUrl(selectedProject.gallery[1], 1200)}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s]"
                    alt="Detail 2"
                  />
                </div>

                <div className="gallery-item md:col-span-12 h-[40vh] md:h-[55vh] overflow-hidden bg-stone-200 my-12">
                  <img
                    src={getImageUrl(selectedProject.gallery[2], 2000)}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s]"
                    alt="Panorama"
                  />
                </div>

                <div className="gallery-item md:col-span-4 h-[60vh] md:h-[80vh] overflow-hidden bg-stone-200">
                  <img
                    src={getImageUrl(selectedProject.gallery[3], 1200)}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-[2s]"
                    alt="Vertical 1"
                  />
                </div>
                <div className="gallery-item md:col-span-8 flex flex-col justify-between">
                  <div className="p-12 md:p-24 bg-stone-900 text-[#F5F2ED] h-full flex flex-col justify-center gap-10">
                    <span className="text-[10px] uppercase tracking-[1em] text-stone-500">The Context</span>
                    <p className="text-3xl md:text-5xl font-serif italic leading-tight">
                      "Every structure we create is a response to the quiet whispers of the landscape."
                    </p>
                    <div className="h-[1px] w-24 bg-stone-700" />
                  </div>
                </div>

                <div className="gallery-item md:col-span-12 h-[60vh] md:h-[80vh] overflow-hidden bg-stone-200 mt-12 mb-20">
                  <img
                    src={getImageUrl(selectedProject.gallery[4], 2000)}
                    className="w-full h-full object-cover transition-transform duration-[3s]"
                    alt="Final view"
                  />
                </div>
              </div>

              <div className="pt-40 pb-20 flex flex-col md:flex-row justify-between items-center border-t border-stone-200 gap-10">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-20 py-7 bg-stone-950 text-white text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-800 transition-all shadow-2xl"
                >
                  Back to Portfolio
                </button>

                <div
                  onClick={() => {
                    const currentIndex = PROJECTS_DATA.findIndex(p => p.title === selectedProject.title);
                    const nextIndex = (currentIndex + 1) % PROJECTS_DATA.length;
                    setSelectedProject(PROJECTS_DATA[nextIndex]);
                    detailRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-8 group cursor-pointer hover:opacity-70 transition-opacity"
                >
                  <div className="text-right">
                    <span className="text-[9px] uppercase tracking-[0.6em] text-stone-400 block mb-2">Up Next</span>
                    <span className="text-2xl font-serif italic text-stone-900 leading-none">
                      {PROJECTS_DATA[(PROJECTS_DATA.findIndex(p => p.title === selectedProject.title) + 1) % PROJECTS_DATA.length].title}
                    </span>
                  </div>
                  <div className="w-16 h-16 rounded-full border border-stone-300 flex items-center justify-center group-hover:bg-stone-900 group-hover:text-white transition-all">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </div>
            </main>
          </div>
        </section>
      )}
    </div>
  );
};

export default Projects;
