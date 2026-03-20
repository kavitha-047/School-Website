import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import heroBg from '../assets/hero.png';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-school-navy">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-multiply bg-cover bg-center" 
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Gradient for text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-school-navy/80 via-school-navy/60 to-school-navy" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-school-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-school-white/20"
        >
          <span className="text-school-yellow font-semibold tracking-wide uppercase text-sm">Empowering the Future</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-school-white leading-tight mb-6"
        >
          Sri Arungaraiamman <br/>
          <span className="text-school-yellow transparent">Nallathaai Vidhyalayam</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-4 max-w-2xl mx-auto text-xl text-school-gray mb-10"
        >
          Quality education for a brighter tomorrow. Providing a nurturing environment for students from 1st to 10th standard.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            to="about"
            smooth={true}
            duration={500}
            offset={-70}
            className="px-8 py-4 border border-transparent text-lg font-bold rounded-full text-school-navy bg-school-yellow hover:bg-school-yellow-light transition-all transform hover:scale-105 shadow-xl cursor-pointer"
          >
            Discover Our Story
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-70}
            className="px-8 py-4 border-2 border-school-yellow text-lg font-bold rounded-full text-school-yellow hover:bg-school-yellow hover:text-school-navy transition-all transform hover:scale-105 shadow-xl cursor-pointer"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator down arrow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <Link to="about" smooth={true} offset={-70} duration={500} className="cursor-pointer">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-8 h-12 border-2 border-school-white/50 rounded-full flex justify-center p-1"
          >
            <motion.div className="w-1.5 h-3 bg-school-yellow rounded-full" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
