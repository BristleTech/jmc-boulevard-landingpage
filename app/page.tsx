import About from "@/components/About";
import Amenities from "@/components/Amenities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import LayoutPlan from "@/components/LayoutPlan";
import Layouts from "@/components/Layouts";
import Location from "@/components/Location";

export default function Home() {
  return (
    <div className="w-full overflow-x-clip bg-cream font-sans text-text">
      <Header />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Layouts />
        <LayoutPlan />
        <Amenities />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
