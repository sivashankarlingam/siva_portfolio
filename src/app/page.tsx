export const metadata = {
  title: 'L.L.V. SIVA SHANKAR | Portfolio',
  description: 'AI & Python Full Stack Developer Portfolio',
}

import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Internships from "@/sections/Internships";
import Achievements from "@/sections/Achievements";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Internships />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}
