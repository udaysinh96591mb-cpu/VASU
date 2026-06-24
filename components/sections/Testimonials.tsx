"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Priya Patel",
      role: "Mother of 5-year-old",
      content: "The best pediatric dentist in Ahmedabad! Dr. Vasupujya made my son feel so comfortable during his root canal. The clinic environment is so colorful and welcoming for kids.",
      rating: 5
    },
    {
      name: "Rahul Shah",
      role: "Father of 8-year-old",
      content: "We were very anxious about my daughter's tooth extraction, but the doctor used painless techniques. She didn't even cry! Highly recommend for their gentle approach.",
      rating: 5
    },
    {
      name: "Sneha Desai",
      role: "Mother of 3-year-old",
      content: "Amazing experience! The play area kept my toddler busy, and the doctor was extremely patient while explaining the preventive care routine. A 5-star clinic indeed.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-mint/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4 justify-center">
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
            Parent Reviews
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Loved by Children, Trusted by Parents
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative group hover:shadow-xl transition-shadow"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 group-hover:text-primary-light transition-colors" />
              
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-slate-600 mb-8 relative z-10 italic">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center text-primary font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{t.name}</h4>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
