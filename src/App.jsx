import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import VisualBreak from "./components/VisualBreak";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="bg-white text-neutral-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <VisualBreak />
        <Contact />
      </main>
    </div>
  );
}
