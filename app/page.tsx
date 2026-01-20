import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import Gallery from './components/sections/Gallery'; // New
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials'; // New
import Location from './components/sections/Location'; // New
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <Pricing />
      <Testimonials />
      <Location />
      <Footer />
    </main>
  );
}