import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import TargetCursor from "./components/ui/cursor";
import MusicPlayer from "./components/ui/MusicPlayer";
import ParticleBackground from "./components/ui/ParticleBackground";

function App() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* Particle — fixed, di belakang semua */}
      <ParticleBackground />

      {/* UI overlay */}
      <div style={{ position: "relative", zIndex: 10 }}>
        <TargetCursor />
        <MusicPlayer />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;