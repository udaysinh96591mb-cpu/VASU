"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar, UserCog } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
              V
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-slate-800 leading-tight">
                Vasupujya Dental
              </h1>
              <p className="text-xs text-primary font-medium">વાસુપૂજ્ય ડેન્ટલ</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4">
              <a
                href="/admin"
                className="flex items-center gap-2 text-sm font-semibold text-[#0f766e] bg-[#ccfbf1] hover:bg-[#14b8a6] hover:text-white px-4 py-2 rounded-full transition-colors"
              >
                <UserCog className="w-4 h-4" />
                Admin
              </a>
              <a
                href="tel:+919924821999"
                className="hidden lg:flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                +91 99248 21999
              </a>
              <a
                href="#appointment"
                className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                Book Now
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-base font-medium text-slate-700 hover:text-primary"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 text-slate-500 font-semibold py-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <UserCog className="w-5 h-5" />
                  Admin Login
                </a>
                <a
                  href="tel:+919924821999"
                  className="flex items-center justify-center gap-2 text-slate-700 font-semibold py-3 rounded-xl bg-slate-50"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  Call +91 99248 21999
                </a>
                <a
                  href="#appointment"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 text-white font-semibold py-3 rounded-xl bg-primary shadow-md"
                >
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
