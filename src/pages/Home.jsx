import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Contact from "../components/Contact";

const Home = () => {
    return (
        <>
           
            <Hero />
            <About />
            <Services/>
            <Skills/>
            <Projects/>
            <Contact/>
        </>
    );
};

export default Home;