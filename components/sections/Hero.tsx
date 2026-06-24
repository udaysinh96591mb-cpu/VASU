"use client";

import { motion } from "motion/react";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-light/50 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-mint-light/50 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-light text-mint font-semibold text-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint"></span>
              </span>
              Accepting New Patients
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight mb-6">
              Ahmedabad's Trusted <span className="text-primary">Pediatric Dental</span> Specialists
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Expert dental care for infants, children, and teenagers in a safe, fun, and stress-free environment. Creating healthy smiles for happy childhoods.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#appointment"
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-primary/30 transform hover:-translate-y-1"
              >
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </a>
              <div className="flex w-full sm:w-auto gap-4">
                <a
                  href="tel:+919924821999"
                  className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-6 py-4 bg-white border border-slate-200 hover:border-primary/30 text-slate-700 rounded-full font-semibold transition-all hover:shadow-md"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="sr-only sm:not-sr-only">Call Now</span>
                </a>
                <a
                  href="https://wa.me/919924821999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-6 py-4 bg-white border border-slate-200 hover:border-[#25D366]/30 text-slate-700 rounded-full font-semibold transition-all hover:shadow-md"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <span className="sr-only sm:not-sr-only">WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500 font-medium">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://images.unsplash.com/photo-1502318217862-aa4e294ba654?w=100&h=100&fit=crop&q=80&auto=format&crop=faces&random=${i}`}
                    alt="Happy Patient"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-amber-400 text-lg">★★★★★</div>
                <span>4000+ Happy Parents</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-square lg:aspect-[4/5] z-10">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
                alt="Child smiling at dentist"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
            </div>
            
            {/* Floating badges */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 glass rounded-2xl p-4 shadow-xl z-20 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm">
                🦷
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Gentle Care</p>
                <p className="text-xs text-slate-500">Painless treatment</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute -top-6 -right-6 md:top-10 md:-right-10 glass rounded-2xl p-4 shadow-xl z-20 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-mint rounded-full flex items-center justify-center text-white text-xl shadow-sm">
                <span className="font-bold">5.0</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Top Rated</p>
                <p className="text-xs text-slate-500">In Ahmedabad</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
