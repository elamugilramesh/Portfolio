import React from "react";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import SkillsCerts from "./components/SkillsCerts";
import Internship from "./components/Internship";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <NavBar />
      <Home />
      <About />
      <Projects />
      <SkillsCerts />
      <Internship />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
