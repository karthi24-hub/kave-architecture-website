
import React, { useState, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  LayoutDashboard,
  Briefcase,
  MessageSquare,
  Settings,
  BarChart3,
  Plus,
  Search,
  Bell,
  User,
  ExternalLink,
  ChevronRight,
  Globe,
  Tag,
  Eye,
  CheckCircle2,
  Clock,
  Lock,
  ArrowLeft,
  Trash2,
  Edit3,
  X,
  Layers,
  HardHat,
  Ruler,
  Image as ImageIcon,
  Upload
} from 'lucide-react';

// --- TYPES ---

interface Project {
  id: string;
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

interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface Package {
  id: string;
  label: string;
  price: string;
  type: 'construction' | 'design';
  description: string;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  type: string;
  message: string;
  date: string;
}

// --- MAIN ADMIN COMPONENT ---

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState<'overview' | 'projects' | 'services' | 'packages' | 'leads' | 'seo'>('overview');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // --- MOCK DATA STATE (Simulating a real database) ---

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'PROJ-001',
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
        'Materiality: Hand-pressed territorial clay bricks sourced from local kilns.'
      ],
      gallery: [
        '1600210492486-724fe5c67fb0',
        '1600607687920-4e2a12cf1a50'
      ]
    },
    {
      id: 'PROJ-002',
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
        'Structure: Post-tensioned concrete slabs for maximum flexibility.'
      ],
      gallery: [
        '1486325212027-82697a233d7a',
        '1554435493-2f8d22960c91'
      ]
    }
  ]);

  const [services, setServices] = useState<Service[]>([
    { id: 'SRV-001', name: 'Architecture Design', category: 'Phase 01', description: 'Structural narratives that harmonize with environment.' },
    { id: 'SRV-002', name: 'Interior Architecture', category: 'Phase 02', description: 'Curation of materials, textures, and custom furniture.' },
    { id: 'SRV-003', name: '3D Visualization', category: 'Phase 04', description: 'Atmospheric digital twins and path tracing.' },
  ]);

  const [packages, setPackages] = useState<Package[]>([
    { id: 'PKG-001', label: 'Basic Design', price: '15', type: 'design', description: 'Essential architectural foundation.' },
    { id: 'PKG-002', label: 'Essential Tier', price: '1899', type: 'construction', description: 'Foundation to finish build.' },
  ]);

  const [leads, setLeads] = useState<Lead[]>([
    { id: 'LD-001', name: 'Sarah Connor', email: 's.connor@sky.net', type: 'Residential', message: 'Looking for a sanctuary build.', date: '2h ago' },
    { id: 'LD-002', name: 'James Howlett', email: 'logan@x.com', type: 'Full Execution', message: 'Need a durable structure.', date: 'Yesterday' },
  ]);

  // --- MODAL & CRUD STATE ---

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'project' | 'service' | 'package' | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  const dashboardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!isLoggedIn) {
        gsap.from('.login-panel', { y: 40, opacity: 0, duration: 1.2, ease: 'power4.out' });
      } else {
        gsap.from('.dashboard-sidebar', { x: -100, opacity: 0, duration: 1, ease: 'power3.out' });
        gsap.from('.dashboard-content', { y: 30, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' });
      }
    }, dashboardRef);
    return () => ctx.revert();
  }, [isLoggedIn, activeView]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'kave2024') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid studio credentials');
    }
  };

  // --- CRUD ACTIONS ---

  const openModal = (type: 'project' | 'service' | 'package', item: any = null) => {
    setModalType(type);
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const deleteItem = (type: 'projects' | 'services' | 'packages' | 'leads', id: string) => {
    if (!window.confirm('Delete this record? This cannot be undone.')) return;
    if (type === 'projects') setProjects(projects.filter(p => p.id !== id));
    if (type === 'services') setServices(services.filter(s => s.id !== id));
    if (type === 'packages') setPackages(packages.filter(pk => pk.id !== id));
    if (type === 'leads') setLeads(leads.filter(l => l.id !== id));
  };

  const saveItem = (data: any) => {
    if (modalType === 'project') {
      if (editingItem) setProjects(projects.map(p => p.id === editingItem.id ? { ...p, ...data } : p));
      else setProjects([{ id: `PROJ-${Math.floor(Math.random() * 999)}`, ...data }, ...projects]);
    }
    if (modalType === 'service') {
      if (editingItem) setServices(services.map(s => s.id === editingItem.id ? { ...editingItem, ...data } : s));
      else setServices([{ id: `SRV-${Math.floor(Math.random() * 999)}`, ...data }, ...services]);
    }
    if (modalType === 'package') {
      if (editingItem) setPackages(packages.map(p => p.id === editingItem.id ? { ...editingItem, ...data } : p));
      else setPackages([{ id: `PKG-${Math.floor(Math.random() * 999)}`, ...data }, ...packages]);
    }
    setIsModalOpen(false);
  };

  if (!isLoggedIn) {
    return (
      <div ref={dashboardRef} className="min-h-screen bg-stone-950 flex items-center justify-center px-6">
        <div className="login-panel w-full max-w-md bg-stone-900 border border-stone-800 p-12 shadow-2xl">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-stone-500 mb-12 hover:text-white transition-colors">
            <ArrowLeft size={12} /> Exit to Studio
          </Link>
          <div className="mb-12">
            <h1 className="text-4xl font-serif italic text-[#F5F2ED] mb-2">Control Tower.</h1>
            <p className="text-stone-500 text-[10px] uppercase tracking-[0.4em]">Kave Studio Command</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-500">Access Key</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 p-5 text-white text-sm focus:outline-none focus:border-stone-400 transition-all tracking-[1em]"
                placeholder="••••••••"
              />
              {error && <p className="text-[10px] text-red-500 uppercase tracking-widest mt-2">{error}</p>}
            </div>
            <button className="w-full py-5 bg-[#F5F2ED] text-stone-900 text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-stone-300 transition-all">
              Initialize Access
            </button>
          </form>
          <p className="mt-12 text-center text-[9px] uppercase tracking-widest text-stone-700 italic">Hint: kave2024</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={dashboardRef} className="min-h-screen bg-[#F5F2ED] flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="dashboard-sidebar w-72 bg-stone-900 text-stone-300 hidden lg:flex flex-col border-r border-stone-800 h-screen sticky top-0">
        <div className="p-10 flex flex-col h-full">
          <div className="mb-16">
            <h2 className="text-xl font-serif font-bold text-white tracking-tighter">KAVE<span className="text-stone-500">.</span></h2>
            <span className="text-[8px] uppercase tracking-[0.6em] text-stone-600 block mt-2">v2.4 Console</span>
          </div>

          <nav className="space-y-2 flex-1">
            <SidebarLink icon={<LayoutDashboard size={16} />} label="Overview" active={activeView === 'overview'} onClick={() => setActiveView('overview')} />
            <SidebarLink icon={<Briefcase size={16} />} label="Projects" active={activeView === 'projects'} onClick={() => setActiveView('projects')} />
            <SidebarLink icon={<Layers size={16} />} label="Services" active={activeView === 'services'} onClick={() => setActiveView('services')} />
            <SidebarLink icon={<Ruler size={16} />} label="Packages" active={activeView === 'packages'} onClick={() => setActiveView('packages')} />
            <SidebarLink icon={<MessageSquare size={16} />} label="Leads" active={activeView === 'leads'} onClick={() => setActiveView('leads')} />
            <SidebarLink icon={<Globe size={16} />} label="SEO" active={activeView === 'seo'} onClick={() => setActiveView('seo')} />
          </nav>

          <div className="mt-auto pt-10 border-t border-stone-800">
            <button onClick={() => setIsLoggedIn(false)} className="w-full py-4 border border-stone-800 text-[10px] uppercase tracking-[0.3em] font-bold text-stone-500 hover:bg-stone-800 hover:text-white transition-all">Deauthorize</button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT Area */}
      <main className="dashboard-content flex-1 h-screen overflow-y-auto">
        <header className="sticky top-0 z-20 bg-[#F5F2ED]/80 backdrop-blur-md px-10 py-8 flex items-center justify-between border-b border-stone-200">
          <div>
            <h1 className="text-3xl font-serif italic text-stone-900 leading-none capitalize">
              {activeView === 'overview' ? 'Executive Narrative' : `${activeView} Lifecycle`}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {(activeView === 'projects' || activeView === 'services' || activeView === 'packages') && (
              <button
                onClick={() => openModal(activeView === 'projects' ? 'project' : activeView === 'services' ? 'service' : 'package')}
                className="flex items-center gap-3 px-8 py-3 bg-stone-900 text-[#F5F2ED] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-stone-700 transition-all shadow-lg"
              >
                <Plus size={14} /> New Record
              </button>
            )}
          </div>
        </header>

        <div className="p-10">
          {activeView === 'overview' && <OverviewGrid projects={projects} leads={leads} />}
          {activeView === 'projects' && <TableList data={projects} columns={['id', 'title', 'cat', 'spec']} onEdit={(p) => openModal('project', p)} onDelete={(id) => deleteItem('projects', id)} />}
          {activeView === 'services' && <TableList data={services} columns={['id', 'name', 'category', 'description']} onEdit={(s) => openModal('service', s)} onDelete={(id) => deleteItem('services', id)} />}
          {activeView === 'packages' && <TableList data={packages} columns={['id', 'label', 'price', 'type', 'description']} onEdit={(p) => openModal('package', p)} onDelete={(id) => deleteItem('packages', id)} />}
          {activeView === 'leads' && <LeadsManager leads={leads} onDelete={(id) => deleteItem('leads', id)} />}
          {activeView === 'seo' && <SEOManager />}
        </div>
      </main>

      {/* CRUD MODAL */}
      {isModalOpen && modalType && (
        <EntityModal
          type={modalType}
          item={editingItem}
          onClose={() => setIsModalOpen(false)}
          onSave={saveItem}
        />
      )}
    </div>
  );
};

// --- SUB-COMPONENTS ---

const SidebarLink = ({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-6 py-4 transition-all duration-300 border-l-4 ${active ? 'bg-stone-800 text-white border-white' : 'border-transparent text-stone-500 hover:text-stone-200 hover:bg-stone-800/30'}`}>
    {icon} <span className="text-[11px] uppercase tracking-[0.3em] font-bold">{label}</span>
  </button>
);

const OverviewGrid = ({ projects, leads }: { projects: Project[], leads: Lead[] }) => (
  <div className="space-y-12">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <StatCard label="Revenue" value="₹14.2 Cr" trend="+18%" icon={<BarChart3 size={18} />} />
      <StatCard label="Active Projects" value={projects.length.toString()} trend="+4" icon={<Briefcase size={18} />} />
      <StatCard label="Inbound Leads" value={leads.length.toString()} trend="+3%" icon={<MessageSquare size={18} />} />
      <StatCard label="Reach" value="4.8k" trend="+12%" icon={<Eye size={18} />} />
    </div>
    <div className="bg-white border border-stone-200 p-12 shadow-sm">
      <h3 className="text-xl font-serif italic mb-8">Recent Submissions</h3>
      <div className="divide-y divide-stone-100">
        {leads.map(l => (
          <div key={l.id} className="py-4 flex justify-between items-center">
            <div>
              <p className="text-sm font-bold">{l.name}</p>
              <p className="text-xs text-stone-400">{l.type}</p>
            </div>
            <span className="text-[10px] text-stone-400 italic">{l.date}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TableList = ({ data, columns, onEdit, onDelete }: { data: any[], columns: string[], onEdit: (item: any) => void, onDelete: (id: string) => void }) => (
  <div className="bg-white border border-stone-200 shadow-sm overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-stone-50 border-b border-stone-200">
        <tr>
          {columns.map(col => <th key={col} className="px-10 py-6 text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400">{col}</th>)}
          <th className="px-10 py-6 text-[10px] uppercase tracking-[0.3em] font-bold text-stone-400 text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-stone-100">
        {data.map(item => (
          <tr key={item.id} className="hover:bg-stone-50 transition-colors">
            {columns.map(col => (
              <td key={col} className="px-10 py-6 text-xs text-stone-900 font-medium">
                {item[col]?.length > 50 ? item[col].substring(0, 50) + '...' : item[col]}
              </td>
            ))}
            <td className="px-10 py-6 text-right">
              <div className="flex justify-end gap-3">
                <button onClick={() => onEdit(item)} className="p-2 text-stone-300 hover:text-stone-900 transition-colors"><Edit3 size={14} /></button>
                <button onClick={() => onDelete(item.id)} className="p-2 text-stone-300 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const LeadsManager = ({ leads, onDelete }: { leads: Lead[], onDelete: (id: string) => void }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {leads.map(l => (
      <div key={l.id} className="bg-white border border-stone-200 p-10 shadow-sm relative group">
        <button onClick={() => onDelete(l.id)} className="absolute top-4 right-4 text-stone-200 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
        <h4 className="text-xl font-serif italic mb-1">{l.name}</h4>
        <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-6">{l.email}</p>
        <p className="text-xs text-stone-500 italic mb-8 leading-relaxed">"{l.message}"</p>
        <div className="flex justify-between items-center text-[9px] uppercase tracking-widest font-bold text-stone-400 border-t pt-4">
          <span>{l.type}</span> <span>{l.date}</span>
        </div>
      </div>
    ))}
  </div>
);

const EntityModal = ({ type, item, onClose, onSave }: { type: 'project' | 'service' | 'package', item: any, onClose: () => void, onSave: (data: any) => void }) => {
  const [formData, setFormData] = useState<any>(item || {
    client: {},
    details: [],
    gallery: []
  });

  const handleSave = () => {
    // Process strings back to arrays if needed
    const processedData = { ...formData };
    if (type === 'project') {
      if (typeof processedData.details === 'string') {
        processedData.details = processedData.details.split('\n').filter((s: string) => s.trim() !== '');
      }
      if (typeof processedData.gallery === 'string') {
        processedData.gallery = processedData.gallery.split(',').map((s: string) => s.trim()).filter((s: string) => s !== '');
      }
    }
    onSave(processedData);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/60 backdrop-blur-sm p-6">
      <div className="bg-[#F5F2ED] w-full max-w-2xl p-12 shadow-2xl relative border border-stone-200 h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-8 right-8 text-stone-400 hover:text-stone-900"><X size={24} /></button>
        <div className="mb-10">
          <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400 font-bold block mb-2">Registry Command</span>
          <h2 className="text-3xl font-serif italic text-stone-900 capitalize">{item ? 'Refine' : 'Add'} {type}</h2>
        </div>
        <div className="space-y-8">
          {type === 'project' && (
            <>
              <div className="grid grid-cols-2 gap-6">
                <Field label="Project Title" value={formData.title || ''} onChange={(val) => setFormData({ ...formData, title: val })} />
                <Field label="Category" value={formData.cat || ''} onChange={(val) => setFormData({ ...formData, cat: val })} />
              </div>
              <div className="grid grid-cols-1 gap-6">
                <UploadField
                  label="Hero Image (ID, URL, or Upload)"
                  value={formData.img || ''}
                  onChange={(val) => setFormData({ ...formData, img: val })}
                />
                <Field label="Specifications" value={formData.spec || ''} onChange={(val) => setFormData({ ...formData, spec: val })} />
              </div>
              <Field label="Coordinates" value={formData.coords || ''} onChange={(val) => setFormData({ ...formData, coords: val })} />

              <div className="p-6 bg-stone-100/50 border border-stone-200 space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold block">Client Profile</span>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Client Name" value={formData.client?.name || ''} onChange={(val) => setFormData({ ...formData, client: { ...formData.client, name: val } })} />
                  <Field label="Location" value={formData.client?.location || ''} onChange={(val) => setFormData({ ...formData, client: { ...formData.client, location: val } })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Year" value={formData.client?.year || ''} onChange={(val) => setFormData({ ...formData, client: { ...formData.client, year: val } })} />
                  <Field label="Service Scope" value={formData.client?.service || ''} onChange={(val) => setFormData({ ...formData, client: { ...formData.client, service: val } })} />
                </div>
              </div>

              <Field
                label="Design Narratives (One per line)"
                value={Array.isArray(formData.details) ? formData.details.join('\n') : formData.details || ''}
                onChange={(val) => setFormData({ ...formData, details: val })}
                isTextarea
              />
              <div className="space-y-4">
                <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold block">Project Gallery</span>
                <Field
                  label="Gallery IDs/URLs (Comma separated)"
                  value={Array.isArray(formData.gallery) ? formData.gallery.join(', ') : formData.gallery || ''}
                  onChange={(val) => setFormData({ ...formData, gallery: val })}
                />
                <div className="p-6 border-2 border-dashed border-stone-200 bg-stone-50 flex flex-col items-center gap-4 group hover:border-stone-400 transition-all">
                  <Upload className="text-stone-300 group-hover:text-stone-900 transition-colors" />
                  <p className="text-[10px] uppercase tracking-widest text-stone-400">Batch Upload Photos</p>
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    id="batch-upload"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      files.forEach(file => {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setFormData((prev: any) => ({
                            ...prev,
                            gallery: [...(Array.isArray(prev.gallery) ? prev.gallery : []), reader.result]
                          }));
                        };
                        reader.readAsDataURL(file as Blob);
                      });
                    }}
                  />
                  <label htmlFor="batch-upload" className="px-6 py-2 bg-stone-900 text-white text-[9px] uppercase tracking-widest font-bold cursor-pointer hover:bg-stone-700">Select Files</label>
                </div>
              </div>
            </>
          )}
          {type === 'service' && (
            <>
              <Field label="Service Name" value={formData.name || ''} onChange={(val) => setFormData({ ...formData, name: val })} />
              <Field label="Category" value={formData.category || ''} onChange={(val) => setFormData({ ...formData, category: val })} />
              <Field label="Description" value={formData.description || ''} onChange={(val) => setFormData({ ...formData, description: val })} isTextarea />
            </>
          )}
          {type === 'package' && (
            <>
              <Field label="Label" value={formData.label || ''} onChange={(val) => setFormData({ ...formData, label: val })} />
              <Field label="Price" value={formData.price || ''} onChange={(val) => setFormData({ ...formData, price: val })} />
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-stone-400">Type</label>
                <select className="w-full bg-white border border-stone-200 p-4 text-xs" value={formData.type || 'design'} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                  <option value="design">Design</option>
                  <option value="construction">Construction</option>
                </select>
              </div>
              <Field label="Description" value={formData.description || ''} onChange={(val) => setFormData({ ...formData, description: val })} isTextarea />
            </>
          )}
        </div>
        <div className="mt-12 flex gap-4 pb-12">
          <button onClick={handleSave} className="flex-1 py-5 bg-stone-900 text-white text-[10px] uppercase tracking-[0.4em] font-bold">Store Record</button>
          <button onClick={onClose} className="px-10 py-5 border border-stone-200 text-stone-500 text-[10px] uppercase tracking-[0.4em] font-bold">Discard</button>
        </div>
      </div>
    </div>
  );
};

const SEOManager = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
    <div className="lg:col-span-8 bg-white border border-stone-200 p-12">
      <h3 className="text-xl font-serif italic mb-8">Metadata Configuration</h3>
      <div className="space-y-8">
        <Field label="Global Title" value="Kave Design Studio | Luxury Architecture & Bespoke Interior Design" />
        <Field label="Meta Description" value="Award-winning premium design-build studio specializing in high-end luxury residential and commercial architecture." isTextarea />
        <Field label="Keywords" value="luxury architecture, bespoke interior design, architecture studio, design-build, 3D visualization" />
      </div>
    </div>
    <div className="lg:col-span-4 space-y-8">
      <div className="bg-stone-100 p-10 border border-stone-200">
        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-stone-900 mb-8">Google SERP Simulator</h4>
        <div className="bg-white p-8 shadow-2xl border border-stone-100 space-y-2">
          <h5 className="text-[#1a0dab] text-xl font-sans hover:underline cursor-pointer leading-tight">Kave Design Studio | Luxury Architecture & Bespoke Interior Design</h5>
          <p className="text-[#006621] text-sm mb-2">https://kavedesign.studio</p>
          <p className="text-[#545454] text-xs leading-relaxed line-clamp-2">Award-winning premium design-build studio specializing in high-end luxury residential and commercial architecture. Bespoke spatial excellence...</p>
        </div>
      </div>
    </div>
  </div>
);

const Field = ({ label, value, onChange, isTextarea }: { label: string, value: string, onChange?: (val: string) => void, isTextarea?: boolean }) => (
  <div className="space-y-2">
    <label className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">{label}</label>
    {isTextarea ? (
      <textarea value={value} onChange={(e) => onChange?.(e.target.value)} rows={3} className="w-full bg-white border border-stone-200 p-4 text-xs focus:outline-none focus:border-stone-900 transition-all resize-none shadow-inner" />
    ) : (
      <input type="text" value={value} onChange={(e) => onChange?.(e.target.value)} className="w-full bg-white border border-stone-200 p-4 text-xs focus:outline-none focus:border-stone-900 transition-all shadow-inner" />
    )}
  </div>
);

const UploadField = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => {
  const isLocal = value.startsWith('data:image');
  const isExternal = value.startsWith('http') || value.length > 15;
  const previewUrl = isLocal ? value : (isExternal ? value : `https://images.unsplash.com/photo-${value}?auto=format&fit=crop&q=60&w=200`);

  return (
    <div className="space-y-3">
      <label className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">{label}</label>
      <div className="flex gap-4">
        <div className="w-24 h-24 bg-stone-100 border border-stone-200 flex-shrink-0 overflow-hidden relative group">
          {value ? (
            <img src={previewUrl} className="w-full h-full object-cover" alt="Preview" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-300">
              <ImageIcon size={20} />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            type="text"
            value={isLocal ? 'Local Image Attached' : value}
            disabled={isLocal}
            placeholder="Enter Unsplash ID or Image URL"
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-white border border-stone-200 p-4 text-xs focus:outline-none focus:border-stone-900 transition-all shadow-inner"
          />
          <div className="flex gap-2">
            <input
              type="file"
              className="hidden"
              id="file-upload"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    onChange(reader.result as string);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <label htmlFor="file-upload" className="flex-1 py-2 bg-stone-100 text-stone-900 text-[9px] uppercase tracking-widest font-bold text-center cursor-pointer hover:bg-stone-200 transition-colors">
              {isLocal ? 'Change Image' : 'Upload Local File'}
            </label>
            {isLocal && (
              <button onClick={() => onChange('')} className="px-4 py-2 border border-red-200 text-red-500 text-[9px] uppercase tracking-widest font-bold hover:bg-red-50 transition-colors">
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, trend, icon }: { label: string, value: string, trend: string, icon: any }) => (
  <div className="bg-white border border-stone-200 p-10 shadow-sm group hover:border-stone-900 transition-all">
    <div className="flex justify-between items-start mb-8">
      <div className="w-10 h-10 bg-stone-50 flex items-center justify-center text-stone-300 group-hover:text-stone-900 transition-colors">{icon}</div>
      <span className="text-[10px] font-bold text-green-500 bg-green-50 px-3 py-1">{trend}</span>
    </div>
    <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-2 font-bold">{label}</p>
    <h3 className="text-3xl font-serif italic text-stone-900">{value}</h3>
  </div>
);

export default Admin;
