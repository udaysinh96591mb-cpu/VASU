"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const highlights = [
    "Specialized pediatric dentistry",
    "Experienced dental specialists",
    "Gentle and painless treatments",
    "Parent-centered approach",
    "Modern equipment and technology",
    "Strict sterilization protocols"
  ];

  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mint-light/40 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400"
                  alt="Child at dentist"
                  className="rounded-2xl shadow-lg w-full object-cover aspect-[4/5]"
                />
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fea5f61eb282?auto=format&fit=crop&q=80&w=400"
                  alt="Modern dental clinic"
                  className="rounded-2xl shadow-lg w-full object-cover aspect-square"
                />
              </div>
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
                  alt="Dentist and child"
                  className="rounded-2xl shadow-lg w-full object-cover aspect-square"
                />
                <div className="bg-primary rounded-2xl shadow-lg w-full aspect-[4/5] p-6 text-white flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  <h3 className="font-display text-4xl font-bold mb-2">15+</h3>
                  <p className="font-medium text-primary-light">Years of Creating Happy Smiles</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-primary rounded-full"></span>
              About Vasupujya Dental
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
              Ahmedabad's Premier Destination for Pediatric Dental Care
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              At Vasupujya Dental, we believe that every child deserves a healthy, beautiful smile and a positive dental experience. Our clinic is thoughtfully designed to provide a welcoming, fear-free environment where children feel comfortable and parents feel confident.
            </p>

            <ul className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-mint flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#team"
                className="px-8 py-4 bg-primary hover:bg-[#0f766e] text-white rounded-full font-semibold text-center transition-colors shadow-lg"
              >
                Meet Our Experts
              </a>
              <a
                href="#facilities"
                className="px-8 py-4 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 rounded-full font-semibold text-center transition-colors shadow-sm"
              >
                Tour Our Clinic
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
