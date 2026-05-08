import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedDrinks from "./components/FeaturedDrinks";
import MenuSection from "./components/MenuSection";
import AboutSection from "./components/AboutSection";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="size-full">
      <Navbar />
      <Hero />
      <FeaturedDrinks />
      <MenuSection />
      <AboutSection />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <Footer />
    </div>
  );
}