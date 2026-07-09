import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProp from "@/components/ValueProp";
import ConciergeServices from "@/components/ConciergeServices";
import AreaGuides from "@/components/AreaGuides";
import FeaturedListings from "@/components/FeaturedListings";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProp />
        <ConciergeServices />
        <AreaGuides />
        <FeaturedListings />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
