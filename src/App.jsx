import { useEffect } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import FloatingEmail from "./components/FloatingEmail";
import "./App.css";

function App() {
  useEffect(() => {
    const handlePointerMove = (event) => {
      const { clientX, clientY } = event;
      document.documentElement.style.setProperty("--pointer-x", `${clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main id="content" className="app-content">
        <Home />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <FloatingEmail />
    </div>
  );
}

export default App;
