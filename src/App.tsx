import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhySodre from './components/WhySodre';
import MenuSection from './components/MenuSection';
import History from './components/History';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-sodre-dark">
      <Navbar />
      <Hero />
      <WhySodre />
      <MenuSection />
      <History />
      <CTA />
      <Footer />
    </div>
  );
}
