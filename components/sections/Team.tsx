"use client";

import { motion } from "motion/react";
import { Award, GraduationCap, MapPin } from "lucide-react";

export function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4 justify-center">
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
            Meet Our Expert
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Dedicated Pediatric Dental Specialist
          </h2>
        </div>

        <div className="max-w-5xl mx-auto bg-slate-50 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-mint-light rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid md:grid-cols-5 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-xl border-4 border-white">
                <img 
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGXR67qq-KCcGO4BikhqBQdxCJ3JdeXBursJjVBF0fGCmDDDRAIxv97XOdUgnHfA0m5XJKCfmd6k79ORBOTbZmw2eMkCyO4cNyUFUw-ivecRKWdKunZAFCh_LYgquNOoYVZMPynbordOxs=s800" 
                  alt="Dr. Vasupujya" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 leading-tight">15+ Years</p>
                  <p className="text-xs text-slate-500">Experience</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-3 space-y-6"
            >
              <div>
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-2">Dr. Vasupujya</h3>
                <p className="text-xl text-primary font-medium mb-4">Chief Pediatric Dentist</p>
                <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-6">
                  <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4 text-mint" /> MDS - Pediatric Dentistry</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-mint" /> Ahmedabad, Gujarat</span>
                </div>
              </div>
              
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  With a passion for children's oral health, Dr. Vasupujya has dedicated his career to making dental visits a fun, positive, and educational experience for both children and parents.
                </p>
                <p>
                  He specializes in preventive care, behavior management, and treating children with special healthcare needs. His gentle approach and engaging personality help even the most anxious children feel at ease in the dental chair.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <p className="font-semibold text-slate-800 mb-4">Specialized In:</p>
                <div className="flex flex-wrap gap-2">
                  {["Painless Dentistry", "Early Orthodontics", "Laser Treatments", "Special Needs Care", "Dental Trauma"].map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-white rounded-full text-sm font-medium text-slate-700 shadow-sm border border-slate-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
