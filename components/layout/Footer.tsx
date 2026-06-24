import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0f766e] text-[#ccfbf1] pt-20 pb-10 border-t border-[#0d6b63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
                V
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-white leading-tight">
                  Vasupujya Dental
                </h2>
                <p className="text-xs text-primary font-medium">વાસુપૂજ્ય ડેન્ટલ</p>
              </div>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Creating healthy smiles for happy childhoods. Ahmedabad's most trusted pediatric dental clinic providing expert and painless care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#0f766e] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#0f766e] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#0f766e] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-primary transition-colors">Meet The Doctor</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Patient Reviews</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Smile Gallery</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="/admin" className="hover:text-primary transition-colors text-slate-400">Admin Login</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-primary transition-colors">Pediatric Dentistry</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Preventive Care</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Painless Root Canal</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Kids Orthodontics</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Laser Treatments</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Emergency Dental Care</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <span className="text-[#ccfbf1]">Rudra Arcade, B-206, Drive In Rd, Next to Mayflower Women's Hospital, Memnagar, Ahmedabad</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-white flex-shrink-0" />
                <a href="tel:+919924821999" className="text-[#ccfbf1] hover:text-white transition-colors">+91 99248 21999</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-white flex-shrink-0" />
                <a href="mailto:info@pediatricdentalclinic.in" className="text-[#ccfbf1] hover:text-white transition-colors">info@pediatricdentalclinic.in</a>
              </li>
            </ul>
            <div className="mt-6">
              <a href="#appointment" className="inline-block px-6 py-3 bg-white text-[#0f766e] hover:bg-[#ccfbf1] rounded-xl font-semibold transition-colors shadow-sm">
                Book Appointment
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#ccfbf1]">
          <p>© {new Date().getFullYear()} Vasupujya Dental. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
