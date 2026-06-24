"use client";

import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              <span className="w-8 h-0.5 bg-primary rounded-full"></span>
              Get in Touch
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
              Visit Vasupujya Dental
            </h2>
            <p className="text-slate-600 text-lg mb-10">
              We're conveniently located in Memnagar, Ahmedabad. Drop by or give us a call to schedule your child's next dental visit.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary border border-slate-100">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Clinic Address</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Rudra Arcade, B-206, Drive In Road,<br />
                    Next to Mayflower Women's Hospital,<br />
                    Memnagar, Ahmedabad, Gujarat 380052
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary border border-slate-100">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Phone Number</h4>
                  <a href="tel:+919924821999" className="text-slate-600 hover:text-primary transition-colors block">+91 99248 21999</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center flex-shrink-0 text-primary border border-slate-100">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-1">Clinic Timings</h4>
                  <p className="text-slate-600">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                  <p className="text-slate-500 text-sm">Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://maps.google.com/?q=Vasupujya+Dental+Ahmedabad"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-colors shadow-md flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" /> Get Directions
              </a>
              <a
                href="https://wa.me/919924821999"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white border border-slate-200 hover:border-[#25D366] text-slate-700 hover:text-[#25D366] rounded-xl font-semibold transition-colors shadow-sm flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="h-[500px] bg-slate-200 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
            {/* Interactive map placeholder - using iframe for Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.6918804677764!2d72.52737667603417!3d23.034337079165684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84cbaf89b6b7%3A0xcb13511195eb4871!2sVasupujya%20Pediatric%20Dental%20Hospital%20%7C%20Kids%20Dentist%20in%20Ahmedabad!5e0!3m2!1sen!2sin!4v1709664539659!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Vasupujya Dental Map Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
