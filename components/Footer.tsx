import React from 'react';
import { GraduationCap, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 text-white">
              <GraduationCap size={32} />
              <span className="text-2xl font-bold font-serif">SANSKAR CLASSES</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              Dedicated to empowering students with knowledge, discipline, and values. Join us to shape a brighter future.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-accent-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-accent-400 transition-colors">About Us</a></li>
              <li><a href="#courses" className="hover:text-accent-400 transition-colors">Courses</a></li>
              <li><a href="#faculty" className="hover:text-accent-400 transition-colors">Faculty</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Pakri Bazar,Hajipur – Mahnar Road</li>
              <li>Bihar</li>
              <li className="pt-2"><a href="tel:+916203333230" className="hover:text-white block">+91 6203333230</a></li>
              <li><a href="tel:+917991179374" className="hover:text-white block">+91 7991179374</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Sanskar Classes. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-500 hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;