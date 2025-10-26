import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Services from './components/Services';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <Hero />
      <Problem />
      <Services />
      <Results />
      <Testimonials />
      <HowItWorks />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
