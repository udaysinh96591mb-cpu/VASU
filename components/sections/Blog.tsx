"use client";

import { motion } from "motion/react";
import { ArrowRight, Calendar, User } from "lucide-react";

export function Blog() {
  const posts = [
    {
      title: "When should your child first visit the dentist?",
      category: "Kids Oral Health",
      img: "https://images.unsplash.com/photo-1598256989800-fea5f61eb282?auto=format&fit=crop&q=80&w=600",
      date: "Oct 12, 2023",
      excerpt: "Discover the best age for your child's first dental checkup and how to prepare them for a positive experience."
    },
    {
      title: "5 Fun Ways to Teach Your Kids to Brush",
      category: "Brushing Tips",
      img: "https://images.unsplash.com/photo-1555621404-37f26f21c210?auto=format&fit=crop&q=80&w=600",
      date: "Sep 28, 2023",
      excerpt: "Make oral hygiene exciting! Here are creative strategies to turn brushing time into a fun daily habit."
    },
    {
      title: "What to Do During a Dental Emergency",
      category: "Dental Emergencies",
      img: "https://images.unsplash.com/photo-1584982751601-97d8c6b12a02?auto=format&fit=crop&q=80&w=600",
      date: "Sep 15, 2023",
      excerpt: "A quick guide for parents on how to handle knocked-out teeth, toothaches, and other dental emergencies."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-primary rounded-full"></span>
              Dental Tips & News
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
              Parent's Guide to Healthy Smiles
            </h2>
          </div>
          <button className="flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors">
            View All Articles <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> Dr. Vasupujya</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                  Read More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
