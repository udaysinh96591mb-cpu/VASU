"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Facilities() {
  const facilities = [
    { title: "Digital X-Ray", img: "https://images.unsplash.com/photo-1584982751601-97d8c6b12a02?auto=format&fit=crop&q=80&w=600", desc: "Low-radiation, precise imaging." },
    { title: "Child Play Area", img: "https://images.unsplash.com/photo-1566454544055-66ec248b1118?auto=format&fit=crop&q=80&w=600", desc: "Fun zone to keep kids entertained." },
    { title: "Modern Treatment Rooms", img: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=600", desc: "Equipped with entertainment screens." },
    { title: "Sterilization Center", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600", desc: "Class-B autoclaves for maximum safety." },
  ];

  return (
    <section id="facilities" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-primary rounded-full"></span>
              Our Facilities
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              State-of-the-Art Dental Clinic
            </h2>
            <p className="text-lg text-slate-600">
              We've invested in the latest dental technology to ensure your child receives the highest standard of care in a comfortable environment.
            </p>
          </div>
          <button className="flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors">
            View All Facilities <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md cursor-pointer"
            >
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
