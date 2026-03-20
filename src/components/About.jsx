import React from 'react';
import { motion } from 'framer-motion';

// Imports for team images
import founderImg from '../assets/founder.jpeg';
import chairmanImg from '../assets/chairman.jpeg';
import trustee1Img from '../assets/trustee1.jpeg';
import trustee2Img from '../assets/trustee2.jpeg';
import aboutImg from '../assets/school_images/648669507_1247269007514032_7515156859827591255_n.jpg';

export default function About() {
  const team = [
    {
      name: "Mr. Nallamuthu",
      role: "Founder",
      bio: "The foundation of the school was laid by him with the sole aim of providing quality education to students from the village sector.",
      image: founderImg
    },
    {
      name: "Mrs. Lakshmi Nallamuthu",
      role: "Chairman",
      bio: "Our mission and vision is to render quality education and empower the knowledge of village students.",
      image: chairmanImg
    },
    {
      name: "Mrs. Hema Devi Nallamuthu B.E., B.Ed.",
      role: "Trustee",
      bio: "Dedicated herself to the development of the school. Over 12 years of experience in innovative education for village students, administration, and public relations. She has a clear vision that enables her to connect people together and find ways to earn their trust.",
      image: trustee1Img
    },
    {
      name: "Mrs. Sudha Nallamuthu B.E.",
      role: "Trustee",
      bio: "Previously she was working as a professor in Maharaja Engineering and Vivekanandha Engineering colleges. Ultimately she gathered all experiences and put together in the development of our school. She is an excellent listener.",
      image: trustee2Img
    }
  ];

  return (
    <section id="about" className="py-24 bg-school-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mission and Story Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-school-yellow transform translate-x-4 translate-y-4 rounded-xl -z-10"></div>
              <img 
                src={aboutImg} 
                alt="Students studying" 
                className="rounded-xl shadow-xl w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2"
          >
            <h2 className="text-sm font-bold text-school-yellow uppercase tracking-widest mb-2">Our Story & Mission</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-school-navy mb-6 leading-tight">
              A Legacy of <br/> Excellence in Education
            </h3>
            <p className="text-school-text-light text-lg mb-6 leading-relaxed">
              <strong>Our Mission:</strong> To render quality education and empower the knowledge of students from village sectors, providing them with the tools and innovative learning methods they need to thrive.
            </p>
            <p className="text-school-text-light text-lg mb-8 leading-relaxed">
              Sri Arungaraiamman Nallathaai Vidhyalayam High School focuses on building a holistic environment where young minds flourish. With highly dedicated founders and staff, we emphasize strong core values alongside academic rigor.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-school-yellow pl-4">
                <p className="text-4xl font-extrabold text-school-navy">100%</p>
                <p className="text-sm text-school-text-light font-medium mt-1">Pass Result in Boards</p>
              </div>
              <div className="border-l-4 border-school-navy pl-4">
                <p className="text-4xl font-extrabold text-school-navy">1:12</p>
                <p className="text-sm text-school-text-light font-medium mt-1">Teacher-Student Ratio</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Meet Our Team Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold text-school-yellow uppercase tracking-widest mb-2"
            >
              Leadership
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold text-school-navy"
            >
              Meet Our Team
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-2xl mx-auto text-school-text-light text-lg"
            >
              The driving force behind our institution's commitment to delivering quality and accessible education to every child.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-school-gray rounded-2xl overflow-hidden shadow-lg border border-school-navy/5 hover:shadow-2xl transition-all"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 hover:scale-105 transition-all duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-school-navy mb-1">{member.name}</h4>
                  <p className="text-school-yellow font-bold text-sm uppercase tracking-wide mb-4">{member.role}</p>
                  <p className="text-school-text-light text-sm leading-relaxed border-t border-school-navy/10 pt-4">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
