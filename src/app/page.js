import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ScrollManager from "./components/ScrollManager";

export default function Home() {
  return (
    <>
      <div id="global-overlay" className="global-overlay"></div>

      <ScrollManager />

      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
