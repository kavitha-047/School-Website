import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Users } from 'lucide-react';
import academicsImg from '../assets/school_images/646880587_1246956634211936_4889470521618838842_n.jpg';

export default function Academics() {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8 text-school-yellow" />,
      title: 'Tamil Nadu State Board',
      description: 'Comprehensive curriculum strictly following the Tamil Nadu State Board guidelines from 1st to 10th standard.'
    },
    {
      icon: <Award className="w-8 h-8 text-school-yellow" />,
      title: 'Excellence in Core Subjects',
      description: 'Strong foundation in Science, Mathematics, English, and Tamil, with language proficiency prioritized.'
    },
    {
      icon: <Users className="w-8 h-8 text-school-yellow" />,
      title: 'Holistic Development',
      description: 'Equal importance given to co-curricular activities, ensuring well-rounded student growth alongside academics.'
    }
  ];

  return (
    <section id="academics" className="py-24 bg-school-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-school-yellow uppercase tracking-widest mb-2"
          >
            Curriculum
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-school-navy"
          >
            Academic Programs
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-school-text-light text-lg"
          >
            We provide structured, engaging, and in-depth educational experiences designed to cultivate critical thinking.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-school-white p-8 rounded-2xl shadow-lg border border-school-gray hover:shadow-xl transition-all"
            >
              <div className="bg-school-navy/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-school-navy mb-4">{feature.title}</h4>
              <p className="text-school-text-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-school-navy rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
            <h4 className="text-2xl md:text-3xl font-bold text-school-white mb-4">
              Classes 1st to 10th Standard
            </h4>
            <p className="text-school-gray/80 text-lg mb-8 leading-relaxed">
              We focus on building a strong early foundation that evolves into rigorous high school preparation, ensuring every student is ready for the pivotal 10th Board Examinations.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center text-school-white font-medium">
                <div className="mr-3 p-1 bg-school-yellow rounded-full">
                  <svg className="w-4 h-4 text-school-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                Primary Education (1st - 5th)
              </li>
              <li className="flex items-center text-school-white font-medium">
                <div className="mr-3 p-1 bg-school-yellow rounded-full">
                  <svg className="w-4 h-4 text-school-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                Middle School (6th - 8th)
              </li>
              <li className="flex items-center text-school-white font-medium">
                <div className="mr-3 p-1 bg-school-yellow rounded-full">
                  <svg className="w-4 h-4 text-school-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                High School (9th - 10th)
              </li>
            </ul>
          </div>
          <div 
            className="md:w-1/2 h-64 md:h-auto bg-cover bg-center"
            style={{ backgroundImage: `url(${academicsImg})` }}
          >
            {/* Image Placeholder area */}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
