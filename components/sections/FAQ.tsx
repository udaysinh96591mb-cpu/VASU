"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

export function FAQ() {
  const faqs = [
    {
      q: "When should my child visit a dentist for the first time?",
      a: "The American Academy of Pediatric Dentistry recommends that a child visit the dentist by their first birthday or within six months after their first tooth erupts."
    },
    {
      q: "How often are dental checkups needed?",
      a: "Generally, we recommend dental checkups every six months. However, depending on your child's oral health, we may suggest more frequent visits to monitor specific issues."
    },
    {
      q: "What if my child fears dental treatment?",
      a: "It's completely normal! Our clinic is designed to be child-friendly, and our staff is trained in behavior management. We use a 'tell-show-do' approach and offer sedation options like laughing gas for anxious children."
    },
    {
      q: "Are dental X-rays safe for children?",
      a: "Yes. We use digital X-rays which emit significantly less radiation than traditional ones. We also use lead aprons to ensure maximum safety. X-rays are crucial for detecting hidden decay and monitoring growth."
    },
    {
      q: "What should I do during a dental emergency?",
      a: "If a tooth is knocked out, keep it moist (in milk or saliva) and contact us immediately. For toothaches, rinse the mouth with warm water and apply a cold compress. Call our emergency number right away for guidance."
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4 justify-center">
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
            Got Questions?
            <span className="w-8 h-0.5 bg-primary rounded-full"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border rounded-2xl transition-all duration-300 ${openIdx === idx ? 'border-primary bg-primary-light/30 shadow-sm' : 'border-slate-200 bg-white hover:border-primary/50'}`}
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className={`font-bold pr-4 ${openIdx === idx ? 'text-primary' : 'text-slate-800'}`}>
                  {faq.q}
                </span>
                <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-primary' : 'text-slate-400'}`} />
              </button>
              
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0 text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
