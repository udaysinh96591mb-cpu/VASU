"use client";

import { motion } from "motion/react";
import { Smile, Zap, UserCheck, Heart, Clock, LayoutList, Shield, Sofa } from "lucide-react";

export function WhyUs() {
  const reasons = [
    { title: "Child-Friendly Clinic", desc: "A vibrant, engaging environment that reduces dental anxiety.", icon: Smile },
    { title: "Advanced Technology", desc: "State-of-the-art equipment for precise diagnostics and care.", icon: Zap },
    { title: "Experienced Specialists", desc: "Highly trained pediatric dentists dedicated to children's oral health.", icon: UserCheck },
    { title: "Painless Procedures", desc: "Gentle techniques ensuring a comfortable experience for your little ones.", icon: Heart },
    { title: "Emergency Care", desc: "Prompt attention and effective relief during dental emergencies.", icon: Clock },
    { title: "Personalized Plans", desc: "Customized treatment strategies tailored to your child's unique needs.", icon: LayoutList },
    { title: "Safe Sterilization", desc: "Strict adherence to international hygiene and safety standards.", icon: Shield },
    { title: "Comfortable Environment", desc: "Relaxing waiting areas designed for both parents and children.", icon: Sofa }
  ];

  return (
    <section className="py-24 bg-[#F0F9FF] text-slate-800 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-mint/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                <span className="w-8 h-0.5 bg-primary rounded-full"></span>
                Why Choose Us
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-800 mb-6">
                Setting the Standard in Pediatric Dental Care
              </h2>
              <p className="text-slate-600 text-lg mb-8">
                We understand that choosing a dentist for your child is a big decision. Here's why thousands of parents in Ahmedabad trust Vasupujya Dental.
              </p>
              <div className="hidden lg:block relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1555621404-37f26f21c210?auto=format&fit=crop&q=80&w=600" 
                  alt="Happy family at dentist"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="glass-dark p-6 rounded-2xl hover:border-primary/50 transition-colors bg-white/60"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{reason.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{reason.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
