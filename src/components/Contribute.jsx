import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Landmark, CreditCard, Gift, BookOpen } from 'lucide-react';

export default function Contribute() {
  return (
    <section id="contribute" className="py-24 bg-school-gray relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-school-yellow opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-school-navy opacity-5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <div className="bg-school-yellow/20 p-4 rounded-full">
              <Heart className="w-10 h-10 text-school-yellow fill-school-yellow" />
            </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-school-navy uppercase tracking-widest mb-2"
          >
            Make a Difference
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-school-navy"
          >
            Support Our Mission
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl mx-auto text-school-text-light text-lg leading-relaxed"
          >
            Your generous contributions enable us to improve facilities, expand our library, and provide scholarships to deserving students in the village sector. Together, we can build a brighter future.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 bg-school-white rounded-3xl p-8 md:p-12 shadow-xl border border-school-navy/5 flex flex-col justify-center"
          >
            <h4 className="text-2xl font-bold text-school-navy mb-6 flex items-center">
              <Landmark className="w-6 h-6 text-school-yellow mr-3" />
              Bank Transfer Details
            </h4>
            
            <div className="space-y-6">
              <div className="bg-school-gray p-4 rounded-xl border border-school-navy/5">
                <p className="text-sm text-school-text-light font-medium mb-1">Account Name</p>
                <p className="text-lg font-bold text-school-navy">Sri Arungaraiamman Educational Trust</p>
              </div>
              
              <div className="bg-school-gray p-4 rounded-xl border border-school-navy/5">
                <p className="text-sm text-school-text-light font-medium mb-1">Account Number</p>
                <p className="text-lg font-bold text-school-navy tracking-wider">1234 5678 9012 3456</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-school-gray p-4 rounded-xl border border-school-navy/5">
                  <p className="text-sm text-school-text-light font-medium mb-1">Bank Name</p>
                  <p className="text-base font-bold text-school-navy">State Bank of India</p>
                </div>
                <div className="bg-school-gray p-4 rounded-xl border border-school-navy/5">
                  <p className="text-sm text-school-text-light font-medium mb-1">IFSC Code</p>
                  <p className="text-base font-bold text-school-navy uppercase">SBIN0001234</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-school-text-light italic text-center">
              * Please include your contact details in the transfer remarks for receipt generation.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 bg-school-navy rounded-3xl p-8 md:p-12 shadow-xl text-school-white flex flex-col justify-between relative overflow-hidden"
          >
            {/* Overlay pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] pointer-events-none mask-image:linear-gradient(to bottom left, black, transparent)"></div>

            <div className="relative z-10">
              <h4 className="text-2xl font-bold text-school-yellow mb-4 flex items-center">
                <Gift className="w-6 h-6 mr-3" />
                Other Ways To Give
              </h4>
              <p className="text-school-gray/80 leading-relaxed mb-8">
                Every contribution matters. Apart from monetary donations, you can also support the school through:
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="bg-school-white/10 p-2 rounded-lg mr-4 mt-1 border border-school-white/20">
                    <BookOpen className="w-5 h-5 text-school-yellow" />
                  </div>
                  <div>
                    <strong className="block text-school-white">Book Donations</strong>
                    <span className="text-sm text-school-gray/70">Donate educational books, storybooks, and encyclopedias to our library.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-school-white/10 p-2 rounded-lg mr-4 mt-1 border border-school-white/20">
                    <CreditCard className="w-5 h-5 text-school-yellow" />
                  </div>
                  <div>
                    <strong className="block text-school-white">Sponsor a Student</strong>
                    <span className="text-sm text-school-gray/70">Cover the annual tuition fees for a deserving underprivileged student.</span>
                  </div>
                </li>
              </ul>
            </div>

            <button className="relative z-10 w-full bg-school-yellow text-school-navy font-bold py-4 rounded-xl hover:bg-school-white transition-colors shadow-lg transform hover:-translate-y-1 border border-transparent">
              Contact Us To Donate
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
