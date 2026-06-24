"use client";

import { motion } from "motion/react";

export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1598256989800-fea5f61eb282?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1566454544055-66ec248b1118?auto=format&fit=crop&q=80&w=400",
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4 justify-center">
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
            Smile Gallery
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Creating Happy Memories
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer ${
                idx === 0 || idx === 3 ? 'md:row-span-2' : ''
              }`}
            >
              <img 
                src={img} 
                alt={`Gallery image ${idx + 1}`} 
                className={`w-full h-full object-cover transition-transform duration-500 hover:scale-110 ${
                  idx === 0 || idx === 3 ? 'aspect-[3/4] md:aspect-auto' : 'aspect-square'
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
