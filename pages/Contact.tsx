
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import ShrinkingHeader from '../components/ShrinkingHeader';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-40">
      <ShrinkingHeader subtitle="Contact" title="Let's Connect" />
      
      <div className="px-6 md:px-12 max-w-screen-xl mx-auto mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <div className="space-y-16">
            <div>
              <h3 className="text-3xl font-serif italic mb-8">Studio Information</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="mt-1 text-stone-400"><MapPin size={24} /></div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Location</h4>
                    <p className="text-lg font-light text-stone-600">
                      Vengikkal, Tiruvannamalai, Annamalai R.F., Tamil Nadu 606604
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="mt-1 text-stone-400"><Phone size={24} /></div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Phone</h4>
                    <p className="text-lg font-light text-stone-600">+91 8754284146</p>
                    <p className="text-lg font-light text-stone-600">+91 95856 22942</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="mt-1 text-stone-400"><Mail size={24} /></div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Email</h4>
                    <p className="text-lg font-light text-stone-600">hello@kavedesign.com</p>
                    <p className="text-lg font-light text-stone-600">projects@kavedesign.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#1A1A1A] p-12 text-[#F5F2ED]">
            <h3 className="text-2xl font-serif italic mb-10">Send a brief inquiry</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-stone-800 py-3 focus:outline-none focus:border-clay transition-all"
                  placeholder="Full Name"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">Your Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-stone-800 py-3 focus:outline-none focus:border-clay transition-all"
                  placeholder="email@address.com"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">Project Type</label>
                <select className="w-full bg-[#1A1A1A] border-b border-stone-800 py-3 focus:outline-none focus:border-clay transition-all">
                  <option>Residential Architecture</option>
                  <option>Commercial Interior</option>
                  <option>3D Walkthrough</option>
                  <option>Full Execution</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-stone-800 py-3 focus:outline-none focus:border-clay transition-all resize-none"
                  placeholder="Tell us about your project"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-5 bg-[#F5F2ED] text-stone-900 text-xs uppercase tracking-[0.4em] font-bold hover:bg-stone-200 transition-all mt-8"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
