import useLenis from "./hooks/useLenis";
import AmbientField from "./components/AmbientField";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Marquee from "./components/Marquee";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";
import SocialDock from "./components/SocialDock";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  useLenis();

  return (
    <>
      <div className="backdrop" />
      <AmbientField />
      <div className="grain" />
      <ScrollProgress />
      <Cursor />
      <Navbar />

      <main className="shell">
        <Hero />
        <About />
        <Marquee />
        <Skills />
        <Projects />
        <Experience />
        <Leadership />
        <Contact />
      </main>

      <SocialDock />
    </>
  );
}
