
import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { X, CheckCircle2, HardHat, Layout, Droplets, Utensils, DoorOpen, Paintbrush, Zap, Ruler, PenTool, Layers } from 'lucide-react';
import ShrinkingHeader from '../components/ShrinkingHeader';

const Packages: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mainCategory, setMainCategory] = useState<'construction' | 'design'>('construction');
  const [activeConstructionTab, setActiveConstructionTab] = useState(0);

  const designPackages = [
    {
      price: "15",
      label: "Basic Design Package",
      icon: <Ruler size={32} />,
      includes: [
        "Floor Plan",
        "3D Elevation"
      ],
      desc: "Essential architectural foundation for visioning your space."
    },
    {
      price: "25",
      label: "Luxury Design Package",
      icon: <PenTool size={32} />,
      includes: [
        "Floor Plan",
        "3D Elevation",
        "Structural Drawings",
        "Site Working Drawings"
      ],
      desc: "Comprehensive documentation for precision execution and structural integrity."
    },
    {
      price: "45",
      label: "Elite Design Package",
      icon: <Layers size={32} />,
      includes: [
        "Floor Plan",
        "3D Elevation",
        "Structural Drawings",
        "Site Working Drawings",
        "Electrical Drawings",
        "Plumbing Drawings"
      ],
      desc: "The ultimate technical blueprint covering every physiological system of the building."
    }
  ];

  const constructionPackages = [
    {
      price: "1899",
      label: "Essential Tier",
      management: [
        "Architect site visit 2 times per week",
        "WhatsApp updates for site status",
        "Architectural support till design completion"
      ],
      structure: [
        "Basement height: up to 2 ft",
        "Steel: ISI-certified brands",
        "Walls: AAC blocks (8” exterior / 4” interior)",
        "Cement: Dalmia",
        "Concrete: M20 (manual mix)",
        "Ceiling height: 10 ft",
        "Parapet: 3 ft (4” thick)"
      ],
      plumbing: [
        "Wall tiles: 2’×1’ up to ₹25",
        "CP Fittings: Cera ₹12,000",
        "Tank: 1000L Sintex",
        "Floor mounted EWC & Basin"
      ],
      flooring: [
        "Living/Dining/Bed: 2’×2’ vitrified tiles",
        "Staircase: Tile",
        "Parking/Terrace: Standard finish"
      ],
      kitchen: [
        "Counter: Granite ₹90/sqft",
        "Sink: SS Sink",
        "Faucet: ₹900"
      ],
      doors: [
        "Main Door: Teak",
        "Windows: Aluminium",
        "Railings: MS"
      ],
      painting: [
        "Interior: Tractor Emulsion",
        "Exterior: Ace"
      ],
      electrical: [
        "Brands: Essar / Fybros",
        "AC points for all bedrooms"
      ],
      exclusions: [
        "Compound Wall @ 425/Sft",
        "Sump & Septic @ 24/Litre",
        "Electricity Connection",
        "Building Plan Approval",
        "Elevation Special Materials"
      ]
    },
    {
      price: "2099",
      label: "Standard Plus",
      management: [
        "Architect site visit 3 times per week",
        "Daily photo uploads via app",
        "Project status monitoring",
        "Design-stage architectural support"
      ],
      structure: [
        "Basement height: up to 3 ft",
        "Steel: Arun TMT / GBR",
        "Walls: Chamber bricks (9” exterior)",
        "Cement: Ramco / Dalmia",
        "Concrete: M20 (RMC for roof)",
        "Parapet: 3 ft (6” thick)"
      ],
      plumbing: [
        "Wall tiles: 2’×2’ up to ₹40",
        "CP Fittings: Parryware ₹17,000",
        "Tank: 2000L Sintex"
      ],
      flooring: [
        "Living/Dining/Bed: 4’×2’ vitrified tiles",
        "Staircase: Granite",
        "Parking/Terrace: Heavy-duty tiles"
      ],
      kitchen: [
        "Counter: Granite ₹140/sqft",
        "Sink: SS Drain Sink",
        "Faucet: ₹2000"
      ],
      doors: [
        "Main Door: Teak",
        "Windows: UPVC",
        "Railings: SS 304"
      ],
      painting: [
        "Interior: Nippon Breeze",
        "Exterior: Sumo Xtra"
      ],
      electrical: [
        "Brands: Legrand",
        "AC points for bedrooms & living"
      ],
      exclusions: [
        "Compound Wall @ 425/Sft",
        "Sump & Septic @ 24/Litre",
        "Electricity Connection",
        "Building Plan Approval",
        "Elevation Special Materials"
      ]
    },
    {
      price: "2399",
      label: "Premium Spec",
      management: [
        "Daily architect site visits",
        "Daily photo & progress updates",
        "Dedicated architect throughout project",
        "Stage-wise site inspections",
        "Material selection support"
      ],
      structure: [
        "Basement height: up to 3.5 ft",
        "Steel: AGNI",
        "Walls: Wire-cut bricks",
        "River sand for plastering",
        "Concrete: M20 (RMC)",
        "RCC lift pit & shaft (if required)"
      ],
      plumbing: [
        "Wall tiles: 4’×2’ up to ₹50",
        "CP Fittings: Jaquar ₹22,000",
        "Tank: 3000L Sintex (Sensor)",
        "Solar heater plumbing included"
      ],
      flooring: [
        "Living/Dining/Bed: Granite / high-end tiles",
        "Staircase: Granite",
        "Parking/Terrace: High-end finish"
      ],
      kitchen: [
        "Counter: Granite ₹160/sqft",
        "Sink: Quartz Sink",
        "Faucet: ₹3500",
        "Designer dining wash basins"
      ],
      doors: [
        "Main Door: Laminated flush",
        "Windows: UPVC",
        "Railings: Full toughened glass"
      ],
      painting: [
        "Interior: Pro Matex Gold",
        "Exterior: Weatherbond Pro"
      ],
      electrical: [
        "Brands: GM",
        "AC points for all rooms",
        "RLCB protected panel boards"
      ],
      exclusions: [
        "Compound Wall @ 425/Sft",
        "Sump & Septic @ 24/Litre",
        "Electricity Connection",
        "Building Plan Approval",
        "Elevation Special Materials"
      ]
    },
    {
      price: "2899",
      label: "Signature Luxury",
      management: [
        "Dedicated architect with frequent site visits",
        "Daily project monitoring",
        "Material & brand selection support",
        "Interior & home décor guidance",
        "Full project hand-holding"
      ],
      structure: [
        "Basement height: up to 5 ft",
        "Steel: TATA Steel",
        "Concrete: M25 (RMC)",
        "Ceiling height: 11 ft",
        "Structural detailing by engineer",
        "RCC lift pit & shaft included"
      ],
      plumbing: [
        "Wall tiles: Designer up to ₹100",
        "CP Fittings: Kohler ₹60,000",
        "Tank: RCC Tank 6000L",
        "Solar heater plumbing included"
      ],
      flooring: [
        "Living/Dining/Bed: 6’×6’ quartz tiles",
        "Staircase: Marble",
        "Parking/Terrace: Premium finish"
      ],
      kitchen: [
        "Counter: Quartz ₹350/sqft",
        "Sink: Multifunction Sink",
        "Faucet: ₹8000",
        "Premium designer dining wash basins"
      ],
      doors: [
        "Main Door: Designer / SS security door",
        "Digital lock",
        "Windows: Toughened glass"
      ],
      painting: [
        "Interior: Asian Royal Shyne",
        "Exterior: Apex Ultima Protek"
      ],
      electrical: [
        "Brands: Touch switches (glass plates)",
        "Power for lifts, solar, CCTV, automation",
        "RLCB protected panel boards"
      ],
      exclusions: [
        "Compound Wall @ 425/Sft",
        "Sump & Septic @ 24/Litre",
        "Electricity Connection",
        "Building Plan Approval",
        "Elevation Special Materials"
      ]
    }
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.package-drafting-line', {
        scaleX: 0, opacity: 0, stagger: 0.1, duration: 2, ease: 'power4.inOut'
      });
      
      gsap.fromTo('.tab-content-area', 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [mainCategory, activeConstructionTab]);

  return (
    <div ref={containerRef} className="pt-24 pb-40 relative bg-[#F5F2ED] overflow-hidden">
      {/* Background Architectural Drafting Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="package-drafting-line absolute top-1/4 left-0 w-full h-[1px] bg-stone-400 origin-left" />
        <div className="package-drafting-line absolute top-3/4 left-0 w-full h-[1px] bg-stone-400 origin-left" />
        <div className="package-drafting-line absolute left-1/3 top-0 h-full w-[1px] bg-stone-400 origin-top" />
      </div>

      <div className="relative z-10 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <ShrinkingHeader subtitle="Investment & Scope" title="Pricing Tiers" />

        {/* High-End Category Switcher */}
        <div className="flex flex-col items-center mb-24">
          <div className="flex bg-stone-200/50 backdrop-blur-sm p-1.5 rounded-none border border-stone-300">
            <button 
              onClick={() => setMainCategory('construction')}
              className={`px-10 py-4 text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 ${
                mainCategory === 'construction' ? 'bg-stone-900 text-white shadow-xl' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              Construction Packages
            </button>
            <button 
              onClick={() => setMainCategory('design')}
              className={`px-10 py-4 text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 ${
                mainCategory === 'design' ? 'bg-stone-900 text-white shadow-xl' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              Design Packages
            </button>
          </div>
          <p className="mt-6 text-[10px] uppercase tracking-widest text-stone-400 italic">
            {mainCategory === 'construction' 
              ? "End-to-end execution solutions from foundation to finish." 
              : "Architectural planning, engineering drawings & visual curation."}
          </p>
        </div>

        <div className="tab-content-area">
          {mainCategory === 'construction' ? (
            /* CONSTRUCTION CONTENT */
            <>
              {/* Construction Package Selector */}
              <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16 mb-32">
                {constructionPackages.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveConstructionTab(i)}
                    className={`group flex flex-col items-center transition-all duration-700 ${
                      activeConstructionTab === i ? 'scale-110' : 'opacity-100 hover:opacity-100'
                    }`}
                  >
                    <span className="text-[9px] uppercase tracking-[0.6em] text-stone-500 mb-2">Build Tier</span>
                    <div className="flex items-baseline gap-1">
                       <span className={`text-5xl md:text-8xl font-serif italic ${activeConstructionTab === i ? 'text-stone-900' : 'text-stone-300'}`}>
                          ₹{p.price}
                       </span>
                       <span className="text-[10px] uppercase tracking-widest text-stone-400">/sqft</span>
                    </div>
                    <div className={`mt-4 h-[2px] bg-stone-900 transition-all duration-700 ${activeConstructionTab === i ? 'w-full' : 'w-0'}`} />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 spec-grid">
                {/* Tier Identity Sidebar */}
                <div className="md:col-span-3 space-y-12">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400 block mb-4 italic">Designation</span>
                    <h2 className="text-4xl md:text-5xl font-serif italic text-stone-900 leading-tight">
                      {constructionPackages[activeConstructionTab].label}
                    </h2>
                  </div>
                  <div className="p-10 border border-stone-200 bg-white/60 backdrop-blur-xl shadow-lg">
                    <div className="flex items-center gap-3 mb-8">
                       <HardHat size={16} className="text-stone-400" />
                       <span className="text-[9px] uppercase tracking-widest text-stone-500 font-bold">Management</span>
                    </div>
                    <ul className="space-y-6">
                      {constructionPackages[activeConstructionTab].management.map((item, i) => (
                        <li key={i} className="text-[10px] leading-relaxed text-stone-600 font-bold uppercase tracking-[0.2em] flex items-start gap-3">
                          <span className="text-stone-900">—</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Core Technical Detail Grid */}
                <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 p-8 md:p-16 bg-white/40 border border-stone-200 shadow-2xl relative">
                  <SpecSection title="Structure" icon={<Layout size={14}/>} items={constructionPackages[activeConstructionTab].structure} index="01" />
                  <SpecSection title="Bathroom" icon={<Droplets size={14}/>} items={constructionPackages[activeConstructionTab].plumbing} index="02" />
                  <SpecSection title="Flooring" icon={<CheckCircle2 size={14}/>} items={constructionPackages[activeConstructionTab].flooring} index="03" />
                  <SpecSection title="Kitchen" icon={<Utensils size={14}/>} items={constructionPackages[activeConstructionTab].kitchen} index="04" />
                  <SpecSection title="Doors & Windows" icon={<DoorOpen size={14}/>} items={constructionPackages[activeConstructionTab].doors} index="05" />
                  <SpecSection title="Painting" icon={<Paintbrush size={14}/>} items={constructionPackages[activeConstructionTab].painting} index="06" />

                  {/* Electrical - Featured Full Width */}
                  <div className="md:col-span-2 lg:col-span-3 mt-12 p-12 bg-stone-900 text-[#F5F2ED] relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-2 h-full bg-stone-600" />
                     <h5 className="text-[10px] uppercase tracking-[0.6em] font-bold text-stone-400 mb-10 flex items-center gap-4">
                       <Zap size={14} className="text-stone-500" /> 07. Electrical & Systems
                     </h5>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
                        {constructionPackages[activeConstructionTab].electrical.map((spec, i) => (
                          <div key={i} className="spec-item text-[11px] leading-relaxed tracking-wide text-stone-300 border-l border-stone-800 pl-6">
                            {spec}
                          </div>
                        ))}
                     </div>
                  </div>

                  {/* Exclusion List */}
                  <div className="md:col-span-2 lg:col-span-3 mt-12 bg-stone-100/50 p-8 border border-stone-200">
                     <h6 className="text-[9px] uppercase tracking-[0.4em] font-bold text-stone-400 mb-6 flex items-center gap-3">
                       Standard Exclusions <X size={12} />
                     </h6>
                     <div className="flex flex-wrap gap-x-10 gap-y-4">
                        {constructionPackages[activeConstructionTab].exclusions.map((exc, i) => (
                          <span key={i} className="text-[9px] uppercase tracking-[0.3em] text-stone-400 italic">
                            {exc}
                          </span>
                        ))}
                     </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* DESIGN CONTENT */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {designPackages.map((pkg, i) => (
                <div key={i} className="group relative bg-white border border-stone-200 p-12 hover:border-stone-900 transition-all duration-700 shadow-sm hover:shadow-2xl">
                  {/* Decorative drafting corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-stone-100 group-hover:border-stone-900 transition-colors" />
                  
                  <div className="text-stone-300 group-hover:text-stone-900 transition-colors mb-10">
                    {pkg.icon}
                  </div>
                  
                  <div className="mb-12">
                    <span className="text-[9px] uppercase tracking-[0.6em] text-stone-400 block mb-2">Package 0{i+1}</span>
                    <h3 className="text-3xl font-serif italic text-stone-900">{pkg.label}</h3>
                  </div>

                  <div className="flex items-baseline gap-2 mb-10 border-b border-stone-100 pb-10">
                    <span className="text-6xl font-serif italic text-stone-900">₹{pkg.price}</span>
                    <span className="text-xs uppercase tracking-widest text-stone-400">/ sq.ft</span>
                  </div>

                  <div className="space-y-6 mb-12">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500 block">Deliverables:</span>
                    <ul className="space-y-4">
                      {pkg.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm text-stone-600 font-medium">
                          <CheckCircle2 size={14} className="text-stone-900" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-stone-400 leading-relaxed italic mb-10 uppercase tracking-wide">
                    {pkg.desc}
                  </p>

                  <button className="w-full py-5 bg-stone-900 text-[#F5F2ED] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-stone-700 transition-all">
                    Enquire Package
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Blueprint CTA */}
      <section className="mt-60 relative h-[60vh] bg-stone-950 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-10">
           <div className="grid grid-cols-12 h-full w-full">
              {[...Array(12)].map((_, i) => <div key={i} className="border-r border-white/10 h-full" />)}
           </div>
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[9px] uppercase tracking-[1em] text-stone-600 block mb-12">Architecture is detail</span>
          <h2 className="text-4xl md:text-8xl font-serif italic text-[#F5F2ED] leading-none mb-12">Bespoke <br />Solution?</h2>
          <button className="px-16 py-7 bg-[#F5F2ED] text-stone-900 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-300 transition-all shadow-2xl">
            Request Custom Draft
          </button>
        </div>
      </section>
    </div>
  );
};

interface SpecSectionProps {
  title: string;
  icon: React.ReactNode;
  items: string[];
  index: string;
}

const SpecSection: React.FC<SpecSectionProps> = ({ title, icon, items, index }) => (
  <div className="spec-section">
    <h4 className="text-[10px] uppercase tracking-[0.5em] text-stone-400 font-bold border-b border-stone-100 pb-4 mb-8 flex items-center gap-3">
      <span className="font-serif italic text-stone-900">{index}</span> {title}
    </h4>
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="spec-item text-[11px] text-stone-600 font-medium flex gap-3 leading-snug">
          <CheckCircle2 size={12} className="text-stone-300 mt-0.5 shrink-0" /> {item}
        </li>
      ))}
    </ul>
  </div>
);

export default Packages;
