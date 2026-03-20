import React from 'react';
import { motion } from 'framer-motion';
import img1 from '../assets/school_images/623365909_1218590430381890_6350391153919889301_n.jpg';
import img2 from '../assets/school_images/628978737_1227189942855272_634732348123568255_n.jpg';
import img3 from '../assets/school_images/629347867_1227189999521933_8246984383096887258_n.jpg';
import img4 from '../assets/school_images/631683277_1227190316188568_561520606359618956_n.jpg';
import img5 from '../assets/school_images/632671576_1227165839524349_4374552702540407098_n.jpg';
import img6 from '../assets/school_images/633308017_1227190262855240_81358943136058657_n.jpg';

export default function Gallery() {
  const images = [
    img1, img2, img3, img4, img5, img6
  ];

  return (
    <section id="gallery" className="py-24 bg-school-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-school-yellow uppercase tracking-widest mb-2"
          >
            Gallery
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-school-navy"
          >
            Memories at a Glance
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-2xl aspect-square cursor-pointer group shadow-md hover:shadow-2xl transition-all"
            >
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-school-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <span className="text-school-yellow font-bold text-lg tracking-wider bg-school-white/10 px-6 py-2 rounded-full border border-school-white/20">View Image</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="px-8 py-4 border-2 border-school-navy text-school-navy font-bold rounded-full hover:bg-school-navy hover:text-school-white transition-all transform hover:scale-105 shadow-md">
            View Full Gallery
          </button>
        </div>

      </div>
    </section>
  );
}
