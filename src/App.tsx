import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import FadeIn from './components/FadeIn';

function App() {
  return (
    <div className="font-inter bg-[#080808] text-white min-h-screen">
      <Navbar />

      <Hero />

      <FadeIn>
        <Skills />
      </FadeIn>

      <FadeIn>
        <Projects />
      </FadeIn>

      <Footer />
    </div>
  );
}

export default App;
