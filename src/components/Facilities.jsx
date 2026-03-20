import React from 'react';
import { motion } from 'framer-motion';
import { Book, Beaker, Trophy, Tent, Palette, Droplets, HeartPulse, Bus } from 'lucide-react';

export default function Facilities() {
  const facilities = [
    {
      icon: <Book className="w-8 h-8 text-school-yellow" />,
      title: 'Library',
      description: 'Extensive library & magazines with more than 3,000 books catering to diverse interests.'
    },
    {
      icon: <Beaker className="w-8 h-8 text-school-yellow" />,
      title: 'Separate Labs',
      description: 'Well-equipped laboratories for Science and Computers covering both Kindergarten and High School.'
    },
    {
      icon: <Trophy className="w-8 h-8 text-school-yellow" />,
      title: 'Sports & Games',
      description: 'Indoor and outdoor games including Chess, Carrom, Cricket, Volleyball, and athletics.'
    },
    {
      icon: <Tent className="w-8 h-8 text-school-yellow" />,
      title: 'Scouts & Guides',
      description: 'Active Bharat Scouts and Guides unit promoting discipline and social service.'
    },
    {
      icon: <Palette className="w-8 h-8 text-school-yellow" />,
      title: 'Clubs & Arts',
      description: 'Dance, Debate teams, Academic Clubs, and Arts to nurture creative talents.'
    },
    {
      icon: <Droplets className="w-8 h-8 text-school-yellow" />,
      title: 'Safe Drinking Water',
      description: 'RO purified drinking water facility available throughout the campus.'
    },
    {
      icon: <HeartPulse className="w-8 h-8 text-school-yellow" />,
      title: 'Medical Support',
      description: 'Emergency aid medical kits and regular medical check-up camps.'
    },
    {
      icon: <Bus className="w-8 h-8 text-school-yellow" />,
      title: 'Transport',
      description: 'Doorstep pick-up and drop-off service covering around a 25 km radius.'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="facilities" className="py-24 bg-school-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-school-yellow uppercase tracking-widest mb-2"
          >
            Campus Life
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-school-navy"
          >
            World-Class Facilities
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-school-text-light text-lg"
          >
            Our campus is designed to provide everything a student needs to explore, learn, and grow safely and comfortably.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {facilities.map((facility, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              className="bg-school-gray rounded-2xl p-6 shadow-sm border border-school-navy/5 hover:shadow-lg transition-all flex flex-col items-start"
            >
              <div className="bg-school-navy text-school-white p-3 rounded-xl mb-4">
                {facility.icon}
              </div>
              <h4 className="text-xl font-bold text-school-navy mb-2">{facility.title}</h4>
              <p className="text-school-text-light text-sm leading-relaxed">
                {facility.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
