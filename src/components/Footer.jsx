import React from 'react';
import { BookOpen, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-scroll';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About Us', to: 'about' },
    { name: 'Admissions', to: 'contact' },
    { name: 'Academics', to: 'academics' },
    { name: 'Facilities', to: 'facilities' }
  ];

  return (
    <footer className="bg-[#00173A] pt-20 pb-10 border-t-4 border-school-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center">
              <BookOpen className="h-10 w-10 text-school-yellow mr-3" />
              <div className="flex flex-col">
                <span className="text-school-white font-extrabold text-xl md:text-2xl leading-tight">Sri Arungaraiamman</span>
                <span className="text-school-yellow text-sm tracking-wider font-semibold">Nallathaai Vidhyalayam</span>
              </div>
            </div>
            <p className="text-school-gray/70 leading-relaxed max-w-sm">
              Providing a nurturing environment for students from 1st to 10th standard. Quality education for a brighter tomorrow.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="bg-school-white/5 p-3 rounded-full text-school-white hover:bg-school-yellow hover:text-school-navy transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-school-white/5 p-3 rounded-full text-school-white hover:bg-school-yellow hover:text-school-navy transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-school-white/5 p-3 rounded-full text-school-white hover:bg-school-yellow hover:text-school-navy transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-school-white/5 p-3 rounded-full text-school-white hover:bg-school-yellow hover:text-school-navy transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-school-white font-bold text-lg mb-6 border-b border-school-white/10 pb-3">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.to} 
                    smooth={true} 
                    offset={-70} 
                    duration={500}
                    className="text-school-gray/80 hover:text-school-yellow cursor-pointer transition-colors hover:pl-2 duration-300 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-school-white font-bold text-lg mb-6 border-b border-school-white/10 pb-3">Contact Us</h4>
            <p className="text-school-gray/80 leading-relaxed max-w-sm mb-4">
              Have questions? We're here to help. Contact us below.
            </p>
            <Link 
              to="contact" 
              smooth={true} 
              offset={-70} 
              duration={500}
              className="inline-block bg-school-yellow text-school-navy font-bold px-6 py-3 rounded-full hover:bg-school-yellow-light transition-colors shadow-md cursor-pointer"
            >
              Get Directions
            </Link>
          </div>

        </div>

        <div className="pt-8 border-t border-school-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-school-gray/50 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Sri Arungaraiamman Nallathaai Vidhyalayam High School. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-school-gray/50 text-sm hover:text-school-yellow transition-colors">Privacy Policy</a>
            <a href="#" className="text-school-gray/50 text-sm hover:text-school-yellow transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
