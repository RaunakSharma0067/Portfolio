import About from "../components/About";
import Skills from "../components/Skills";
import Certificate from "../components/Certificate";
import Contact from "../components/Contact";
import Project from "../components/Projects";
import Hero from "../components/Hero";


function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Project/>
      <Certificate />
      <Contact />
      
    </>
  );
}

export default Home;