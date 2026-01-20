'use client';

import { Eye, Smartphone, Server, Home, Building2, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThreeDCard } from '../ui/ThreeDCard';

const services = [
  { icon: <Home size={32} />, title: "Residential", desc: "Complete home protection with discreet cameras." },
  { icon: <Building2 size={32} />, title: "Commercial", desc: "Scalable systems for offices and warehouses." },
  { icon: <Smartphone size={32} />, title: "Remote Access", desc: "View live footage from your phone anywhere." },
  { icon: <Eye size={32} />, title: "Night Vision", desc: "Color night vision and AI human detection." },
  { icon: <Server size={32} />, title: "Cloud Storage", desc: "Hybrid storage so you never lose footage." },
  { icon: <Wrench size={32} />, title: "Support", desc: "24/7 maintenance and rapid repair support." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Expertise</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Future-ready security ecosystems.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-64" // Fixed height for 3D effect
            >
              <ThreeDCard className="cursor-pointer">
                <div className="text-center p-6">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                  <p className="text-slate-600 text-sm">{service.desc}</p>
                </div>
              </ThreeDCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}