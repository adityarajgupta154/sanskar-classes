import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock Body Scroll when Menu is Open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Contact', href: '#enquiry' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className={`fixed w-full z-[100] transition-all duration-300 ${isOpen
          ? 'bg-white shadow-lg py-3'
          : scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center relative z-[101]">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="bg-primary-900 text-white p-2 rounded-lg group-hover:scale-105 transition-transform duration-300">
            <GraduationCap size={28} />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-bold font-serif leading-none ${scrolled || isOpen ? 'text-primary-900' : 'text-primary-900 md:text-white'}`}>
              SANSKAR
            </span>
            <span className={`text-sm font-medium tracking-widest ${scrolled || isOpen ? 'text-slate-600' : 'text-slate-600 md:text-blue-100'}`}>
              CLASSES
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold tracking-wide uppercase hover:text-accent-500 transition-colors relative group ${scrolled ? 'text-slate-700' : 'text-slate-100 hover:text-white'
                }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 transition-all duration-300 group-hover:w-full`}></span>
            </a>
          ))}
          <a
            href="tel:+916203333230"
            className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Phone size={18} />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className={`p-2 rounded-md transition-colors ${scrolled || isOpen ? 'text-slate-900' : 'text-primary-900 md:text-white'}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-[90] transform transition-all duration-500 ease-in-out md:hidden flex flex-col pt-32 px-6 gap-8 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
          }`}
      >
        <div className="flex flex-col gap-6 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-serif font-bold text-primary-900 hover:text-accent-500 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 w-full max-w-xs mx-auto">
          <a
            href="tel:+916203333230"
            className="w-full text-center bg-primary-900 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Call: +91 6203333230
          </a>
          <a
            href="tel:+917991179374"
            className="w-full text-center bg-accent-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Call: +91 7991179374
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;