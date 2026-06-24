"use client";

import { motion } from "motion/react";
import { 
  Baby, 
  Stethoscope, 
  ShieldCheck, 
  Sparkles, 
  Activity, 
  Crown, 
  Maximize2, 
  Braces, 
  ThumbsUp, 
  Zap, 
  Moon, 
  AlertCircle, 
  HeartPulse, 
  Smile, 
  HeartHandshake
} from "lucide-react";

export function Services() {
  const services = [
    { title: "Pediatric Dentistry", icon: Baby, color: "bg-blue-100 text-blue-600", desc: "Comprehensive dental care tailored for children." },
    { title: "Dental Checkups", icon: Stethoscope, color: "bg-teal-100 text-teal-600", desc: "Regular exams to ensure optimal oral health." },
    { title: "Preventive Care", icon: ShieldCheck, color: "bg-emerald-100 text-emerald-600", desc: "Fluoride treatments and sealants to prevent cavities." },
    { title: "Tooth-Colored Fillings", icon: Sparkles, color: "bg-purple-100 text-purple-600", desc: "Aesthetic restorations for decayed teeth." },
    { title: "Pediatric Root Canal", icon: Activity, color: "bg-rose-100 text-rose-600", desc: "Saving infected primary teeth safely." },
    { title: "Stainless Steel Crowns", icon: Crown, color: "bg-amber-100 text-amber-600", desc: "Durable protection for severely damaged teeth." },
    { title: "Space Maintainers", icon: Maximize2, color: "bg-indigo-100 text-indigo-600", desc: "Holding space for permanent teeth." },
    { title: "Orthodontic Treatment", icon: Braces, color: "bg-sky-100 text-sky-600", desc: "Early intervention for bite and alignment issues." },
    { title: "Habit Breaking", icon: ThumbsUp, color: "bg-orange-100 text-orange-600", desc: "Appliances to stop thumb sucking and tongue thrusting." },
    { title: "Laser Dentistry", icon: Zap, color: "bg-yellow-100 text-yellow-600", desc: "Minimally invasive, painless procedures." },
    { title: "Sedation Dentistry", icon: Moon, color: "bg-violet-100 text-violet-600", desc: "Nitrous oxide for anxious young patients." },
    { title: "Emergency Care", icon: AlertCircle, color: "bg-red-100 text-red-600", desc: "Immediate attention for dental pain or trauma." },
    { title: "Dental Trauma Care", icon: HeartPulse, color: "bg-pink-100 text-pink-600", desc: "Expert handling of knocked-out or broken teeth." },
    { title: "Infant Oral Health", icon: Smile, color: "bg-cyan-100 text-cyan-600", desc: "Guidance and care starting from the first tooth." },
    { title: "Special Needs Dentistry", icon: HeartHandshake, color: "bg-lime-100 text-lime-600", desc: "Compassionate care for children with special needs." }
  ];

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4 justify-center">
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
            Our Expertise
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Comprehensive Pediatric Dental Services
          </h2>
          <p className="text-lg text-slate-600">
            From preventive care to advanced treatments, we provide everything your child needs for a lifetime of healthy smiles under one roof.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group flex flex-col items-center text-center"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${service.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
