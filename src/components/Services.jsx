import React, { useState } from "react";
import {
  FaArrowRight,
  FaCode,
  FaObjectGroup,
  FaDatabase,
  FaCircleCheck,
  FaChevronUp,
} from "react-icons/fa6";
import { motion } from "framer-motion";

const Services = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const services = [
    {
      title: "Responsive Web Design",
      icon: <FaObjectGroup />,
      details: [
        "Mobile-first approach",
        "Clean CSS / Tailwind",
        "Cross-browser support",
      ],
    },
    {
      title: "React JS Developer",
      icon: <FaCode />,
      details: [
        "Modern Hooks & State",
        "Reusable Components",
        "API Integrations",
      ],
    },
    {
      title: ".Net Developer",
      icon: <FaDatabase />,
      details: [
        "RESTful API Design",
        "Secure Backend",
        "Database Management",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      id="services"
      className="py-24 bg-white relative overflow-hidden"
      initial={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Services</h2>
          <p className="text-gray-400 text-sm font-medium">What I offer</p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className={`group p-10 rounded-3xl border bg-white cursor-pointer transition-all duration-300 transform hover:scale-105 hover:border-b-2 hover:border-orange-500 shadow-sm ${
                expandedIndex === index ? "border-orange-500 shadow-lg border-b-2" : "border-gray-100"
              }`}
            >
              <div
                className={`text-4xl w-20 h-20 flex items-center justify-center mx-auto rounded-2xl mb-6 transition-all duration-300 ${
                  expandedIndex === index
                    ? "bg-orange-500 text-white"
                    : "bg-gray-50 text-orange-500" 
                }`}
              >
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-500 mb-4 transition-colors duration-300 group-hover:text-black">
                {item.title}
              </h3>

              <div className="flex items-center justify-center gap-2 text-xs font-bold text-orange-500 mb-2">
                {expandedIndex === index ? "SHOW LESS" : "VIEW MORE"}
                {expandedIndex === index ? (
                  <FaChevronUp size={10} />
                ) : (
                  <FaArrowRight size={10} />
                )}
              </div>

              <div
                className={`transition-all duration-500 overflow-hidden ${
                  expandedIndex === index
                    ? "max-h-60 opacity-100 mt-6"
                    : "max-h-0 opacity-0"
                }`}
              >
                <ul className="text-left space-y-3 border-t pt-6 border-gray-100">
                  {item.details.map((detail, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-gray-400 font-medium text-sm transition-colors duration-300 group-hover:text-gray-600"
                    >
                      <FaCircleCheck className="text-orange-500" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-24 flex justify-center px-6"
      >
        <hr className="w-full max-w-6xl border-t-2 border-gray-100" />
      </div>
    </motion.section>
  );
};

export default Services;