"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, Clock, User, Phone, Mail, MessageSquare } from "lucide-react";

export function Appointment() {
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    childAge: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    
    // Save to localStorage
    const newAppointment = {
      id: Date.now(),
      parent: formData.parentName,
      child: `${formData.childName} (${formData.childAge})`,
      date: formData.date,
      time: formData.time,
      status: "Pending"
    };

    const existingAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    localStorage.setItem('appointments', JSON.stringify([newAppointment, ...existingAppointments]));

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        parentName: "",
        childName: "",
        childAge: "",
        phone: "",
        email: "",
        date: "",
        time: "",
        message: ""
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="appointment" className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555621404-37f26f21c210?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center mix-blend-overlay opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Book Your Child's Smile Visit Today
            </h2>
            <p className="text-xl text-primary-light mb-8">
              Scheduling an appointment is quick and easy. Fill out the form, and our team will get back to you to confirm your visit.
            </p>
            
            <div className="space-y-6 hidden lg:block">
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-primary-light">Emergency? Call us directly</p>
                  <a href="tel:+919924821999" className="text-xl font-bold hover:text-mint transition-colors">
                    +91 99248 21999
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-[#25D366]/20 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <p className="text-sm text-primary-light">Prefer WhatsApp?</p>
                  <a href="https://wa.me/919924821999" target="_blank" rel="noreferrer" className="text-xl font-bold hover:text-mint transition-colors">
                    Chat with our team
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-2xl text-slate-800"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600 ml-1">Parent's Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input required type="text" name="parentName" value={formData.parentName} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="John Doe" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600 ml-1">Child's Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input required type="text" name="childName" value={formData.childName} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Jane Doe" />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600 ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600 ml-1">Child's Age</label>
                  <input required type="number" name="childAge" value={formData.childAge} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="e.g. 5" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600 ml-1">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-600 ml-1">Preferred Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <select required name="time" value={formData.time} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all appearance-none">
                      <option value="">Select Time</option>
                      <option value="morning">Morning (10 AM - 1 PM)</option>
                      <option value="afternoon">Afternoon (4 PM - 8 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-600 ml-1">Message (Optional)</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none" placeholder="Any specific concerns?"></textarea>
              </div>

              <div className="flex gap-4 pt-2">
                <button 
                  type="button"
                  onClick={() => setFormData({ parentName: "", childName: "", childAge: "", phone: "", email: "", date: "", time: "", message: "" })}
                  className="w-1/3 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold py-4 rounded-xl transition-all shadow-sm"
                >
                  Clear
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitted}
                  className={`w-2/3 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                    isSubmitted ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-primary hover:bg-[#0f766e]'
                  }`}
                >
                  {isSubmitted ? "Request Sent Successfully!" : "Confirm Request"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
