import Hero from './components/Hero';
// import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="font-inter bg-[#080808] text-white min-h-screen">
      <Navbar />
      <Hero />
      <Skills />
      {/* <About /> */}
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
