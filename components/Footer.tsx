
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Mail, Shield } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-[#F5F2ED] py-20 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-stone-800 pb-20">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-serif mb-6 italic">Let's craft your space.</h2>
            <p className="text-stone-400 max-w-sm mb-8 leading-relaxed">
              Award-winning architecture and interior design studio based in Dubai, creating spaces that inspire and endure.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-stone-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-stone-400 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-stone-400 transition-colors"><Mail size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-6">Explore</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/about" className="hover:text-stone-400 transition-colors">About Studio</Link></li>
              <li><Link to="/services" className="hover:text-stone-400 transition-colors">Services</Link></li>
              <li><Link to="/projects" className="hover:text-stone-400 transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-stone-400 transition-colors">Get in Touch</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest text-stone-500 mb-6">Contact</h4>
            <p className="text-sm mb-4">Vengikkal, Tiruvannamalai, Annamalai R.F., Tamil Nadu 606604</p>
            <p className="text-sm font-medium">hello@kavedesign.com</p>
            <p className="text-sm">+91 8754284146</p>
            <p className="text-sm">+91 95856 22942</p>
          </div>
        </div>
        
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-stone-600">
          <div className="flex items-center gap-6">
            <p>© 2024 KAVE DESIGN STUDIO. ALL RIGHTS RESERVED.</p>
            <Link to="/admin" className="flex items-center gap-2 hover:text-stone-400 transition-all opacity-50 hover:opacity-100">
              <Shield size={10} />
              Studio Admin
            </Link>
          </div>
          <div className="mt-4 md:mt-0 space-x-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
