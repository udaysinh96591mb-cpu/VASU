import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { TrustIndicators } from '@/components/sections/Trust';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { WhyUs } from '@/components/sections/WhyUs';
import { Facilities } from '@/components/sections/Facilities';
import { Team } from '@/components/sections/Team';
import { Testimonials } from '@/components/sections/Testimonials';
import { Gallery } from '@/components/sections/Gallery';
import { Appointment } from '@/components/sections/Appointment';
import { Blog } from '@/components/sections/Blog';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-mint-light selection:text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <TrustIndicators />
        <Appointment />
        <About />
        <Services />
        <WhyUs />
        <Facilities />
        <Team />
        <Testimonials />
        <Gallery />
        <Blog />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
