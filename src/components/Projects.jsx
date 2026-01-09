import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import ProjectCards from "./ProjectCards";

const Projects = () => {
  const [activeId, setActiveId] = useState(null);
  const [category, setCategory] = useState("All");

  const projectsData = [
    { 
      title: 'The AI Agency', 
      image: '/image/aiaengcy.jpg', 
      tech: 'React JS, Tailwind CSS, Framer Motion', 
      netlify: 'https://the-aiagency.netlify.app',
      github: 'https://github.com/manprajapati4640-byte/the-ai-agency', 
      category: 'Web Development'
    },
    { 
      title: 'The Builders',
      image: '/image/builder.jpg', 
      tech: 'React JS, Tailwind CSS, Responsive Design', 
      netlify: 'https://mj-builders.netlify.app',
      github: 'https://github.com/manprajapati4640-byte/mj-builders', 
      category: 'Web Development'
    }
  ];

  const filteredProjects = category === "All" 
    ? projectsData 
    : projectsData.filter(p => p.category === category);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="pt-10 pb-10 bg-white"
      id="projects"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-6 text-dark-100">
          My <span className="text-orange-500"> Projects</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {["All", "Web Development", "Backend"].map((btn) => (
            <button
              key={btn}
              onClick={() => {
                setCategory(btn);
                setActiveId(null); 
              }}
              className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                category === btn 
                ? "bg-orange-500 text-white shadow-lg shadow-orange-200" 
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}>
              {btn}
            </button>
          ))}
        </div>

        <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12">
          A selection of my recent work including front-end and heavy-duty development.
        </p>
      </div>
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 text-left"
      >
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title} 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCards 
                {...project}
                isActive={activeId === index}
                onClick={() => setActiveId(activeId === index ? null : index)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-400 italic">No projects found in {category}. More coming soon!</p>
        </div>
      )}

      <div className="container mx-auto px-6 pt-16">
        <hr className="border-t-2 border-gray-200" />
      </div>
    </motion.div>
  );
};

export default Projects;