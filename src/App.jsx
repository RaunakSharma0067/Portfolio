import { Routes, Route } from "react-router-dom";

import Header from "./partials/Header";

import Home from "./pages/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Certificate from "./components/Certificate";
import Projects from "./components/Projects";


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/certificate" element={<Certificate />} />
        <Route path="/Projects" element={<Projects />} />

      </Routes>

    </>
  );
}

export default App;