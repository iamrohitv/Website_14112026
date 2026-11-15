import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { Outcomes } from "@/components/sections/Outcomes";
import { GettingStarted } from "@/components/sections/GettingStarted";
import { UseCases } from "@/components/sections/UseCases";
import { Comparison } from "@/components/sections/Comparison";
import { FAQ } from "@/components/sections/FAQ";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Statement />
        <HowItWorks />
        <Testimonials />
        <Outcomes />
        <GettingStarted />
        <UseCases />
        <Comparison />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
