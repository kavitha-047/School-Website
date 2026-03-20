import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, BookOpen } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Academics', to: 'academics' },
    { name: 'Facilities', to: 'facilities' },
    { name: 'Contribute', to: 'contribute' },
    { name: 'Gallery', to: 'gallery' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-school-navy shadow-lg py-3' : 'bg-school-navy/95 py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer">
            <BookOpen className="h-8 w-8 text-school-yellow mr-2" />
            <div className="flex flex-col">
              <span className="text-school-white font-bold text-lg md:text-xl leading-tight">Sri Arungaraiamman</span>
              <span className="text-school-yellow text-xs tracking-wider">Nallathaai Vidhyalayam</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                className="text-school-white hover:text-school-yellow cursor-pointer font-medium text-sm transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="bg-school-yellow text-school-navy font-bold px-5 py-2 rounded-full cursor-pointer hover:bg-school-yellow-light transition-colors transform hover:scale-105 active:scale-95 shadow-md"
            >
              Admissions
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-school-white hover:text-school-yellow focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-school-navy border-t border-school-navy-light absolute w-full shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                onClick={() => setIsOpen(false)}
                className="text-school-white hover:text-school-yellow block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              onClick={() => setIsOpen(false)}
              className="bg-school-yellow text-school-navy block px-3 py-2 rounded-md text-base font-bold mt-2 mx-3 text-center"
            >
              Admissions
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
