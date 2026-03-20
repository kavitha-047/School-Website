import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const contactDetails = [
    {
      icon: <MapPin className="w-6 h-6 text-school-yellow" />,
      title: 'Mailing Address',
      content: 'SRI ARUNGARAIAMMAN NALLATHAAI VIDHYALAYAM HIGH SCHOOL\nKottamangalam to Thungavi Road, Kottamangalam (Post)\nUdumalpet Taluk, Tiruppur District - 642201'
    },
    {
      icon: <Phone className="w-6 h-6 text-school-yellow" />,
      title: 'Phone Numbers',
      content: '+91 98655 31342\n+91 77084 44124'
    },
    {
      icon: <Mail className="w-6 h-6 text-school-yellow" />,
      title: 'Email Address',
      content: 'hello@arungaraiamman.co.in'
    },
    {
      icon: <Clock className="w-6 h-6 text-school-yellow" />,
      title: 'Opening Hours',
      content: 'Monday to Friday\n09:30 - 17:00 (IST)'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-school-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-school-yellow uppercase tracking-widest mb-2"
          >
            Get In Touch
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-school-navy"
          >
            Contact Information
          </motion.h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3 space-y-8 bg-school-navy p-8 md:p-10 rounded-3xl shadow-xl text-school-white"
          >
            {contactDetails.map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="bg-school-white/10 p-3 rounded-full mt-1 border border-school-white/20">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-school-yellow mb-2">{item.title}</h4>
                  <p className="whitespace-pre-line text-school-gray/90 leading-relaxed font-medium">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-2/3 bg-school-gray rounded-3xl overflow-hidden shadow-lg border border-school-gray/80"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15682.029800762118!2d77.1678!3d10.617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9cb8a9fccaecf%3A0xe7cba66de7e7bd66!2sKottamangalam%2C%20Tamil%20Nadu%20642201!5e0!3m2!1sen!2sin!4v1715875200000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '400px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="School Location Map"
              className="grayscale-[30%] contrast-[1.1]"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
