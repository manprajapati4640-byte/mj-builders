import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const words = [".Net Developer", "React JS Developer"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (reverse ? -1 : 1));
      },
      reverse ? 75 : 150
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen w-full flex items-center pt-24 pb-16 bg-white text-gray-900 border-b-2 border-gray-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10 w-full">
        {/* left side */}
        <div className="md:w-1/2 w-full">
          <h1 className="text-4xl md:text-6xl font-semibold mb-4 text-dark-100 tracking-tight">
            Hi, I'm <span className="text-orange-500">Man Prajapati</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-[#333] h-10 md:h-12">
            {words[index].substring(0, subIndex)}
            <span className="border-r-4 border-orange-500 ml-1 animate-pulse"></span>
          </h2>

          <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
            I create stunning web experiences with modern technologies and
            innovative design.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="px-10 py-3 border-2 border-[#ff8c00] text-[#ff8c00] 
                  rounded-full font-bold text-center min-w-40
                    transition-all duration-300 ease-in-out
                   hover:bg-[#ff8c00] hover:text-white hover:shadow-[0_10px_20px_rgba(255,140,0,0.3)]
                   active:scale-95"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="px-10 py-3 border-2 border-dark-100 bg-dark-100 text-white
    rounded-full font-bold text-center min-w-40
    transition-all duration-300 ease-in-out
    hover:bg-transparent hover:text-dark-100 hover:shadow-[0_10px_20px_rgba(0,0,0,0.1)]
    active:scale-95"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* right side */}
        <div className="md:w-1/2 flex justify-center items-center w-full">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="home__img relative w-full h-full overflow-hidden shadow-md">
              <img
                src="/image/look.jpg"
                alt="Man Prajapati"
                className="w-full h-full object-cover object-top scale-110 transform translate-y-2"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
