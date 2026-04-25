import React from "react";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Mentorship from "./components/Mentorship";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Expertise />
        <Projects />
        <Research />
        <Mentorship />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
