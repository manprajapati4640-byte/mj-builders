import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, Headphones, FileText } from "lucide-react";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      id="about"
      style={{ overflowX: "hidden" }}
      className="py-20 bg-white border-b-2 border-gray-200"
    >
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
          About <span className="text-orange-500">Me</span>
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16 text-base">
          Get to know more about my background and passion
        </p>

        <div className="flex flex-col md:flex-row items-stretch gap-12">
          {/* Image */}
          <div className="md:w-1/2 flex">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full overflow-hidden"
            >
              <div className="w-full min-h-75 rounded-[2.5rem] overflow-hidden shadow-md border-2 border-gray-100">
                <motion.img
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full object-cover max-w-full"
                  src="/image/look.jpg"
                  alt="Man Prajapati"
                />
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="md:w-1/2 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">
              My Journey as a Developer
            </h3>

            <p className="text-gray-900 mb-5 leading-relaxed text-xl">
              I am a Full-Stack Developer with experience in React JS and .NET, specializing in 
              building modern, responsive, and high-performance web applications. </p>

            <p className="text-gray-900 mb-5 leading-relaxed text-xl">
              I design clean and intuitive frontend interfaces and develop secure, scalable backend
               systems to ensure reliability and efficiency. </p>

            <p className="text-gray-900 mb-8 leading-relaxed text-xl">
               I focus on writing clean, maintainable code and delivering practical solutions that solve real-world problems. </p>
           

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
<Card icon={<Award />} title="Experience" value="1 Year (Internship & Training )" />
              <Card icon={<Briefcase />} title="Completed" value="10+ Projects" />
              <Card icon={<Headphones />} title="Support" value="24/7" />
            </div>
            <div className="flex justify-center">
              <motion.a
                href="public/Man_Prajapati-resume.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 border-2 border-orange-500 text-orange-500 
                hover:bg-orange-500 hover:text-white font-bold py-3 px-9 rounded-2xl transition-all"
              >
                <FileText className="w-5 h-5" />
                Download CV
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Card = ({ icon, title, value }) => (
  <div
    className="
      group p-4 bg-white border rounded-2xl text-center shadow-sm
      transition-all duration-300 transform
      hover:scale-105
      hover:border-b-[0.5px] hover:border-orange-500"
  >
    <div className="flex justify-center text-orange-500 mb-2">
      {icon}
    </div>
    <h3 className="text-xs font-bold text-gray-500 group-hover:text-black">
      {title}
    </h3>
    <span className="text-xs text-gray-400 group-hover:text-black">
      {value}
    </span>
  </div>
);

export default About;
