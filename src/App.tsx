import { BookingProvider } from "@/context/BookingContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Barbershops } from "@/components/sections/Barbershops";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Booking } from "@/components/sections/Booking";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function App() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Barbershops />
        <CtaBanner />
        <Booking />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </BookingProvider>
  );
}
