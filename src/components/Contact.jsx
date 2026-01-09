import React, { useRef } from "react"; 
import emailjs from '@emailjs/browser'; 
import { motion } from "framer-motion";
import { FaMapMarkedAlt } from "react-icons/fa";
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaSquareFacebook,
} from "react-icons/fa6";
const Contact = () => {
  const form = useRef(); 
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,    
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,   
      form.current, 
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY    
    )
    .then((result) => {
        alert("Message sent successfully!");
        e.target.reset(); 
    }, (error) => {
        alert("Failed to send message:" + error.text);
    });
  };
  return (
    <div className="bg-white overflow-hidden">
      <div className="container mx-auto px-6">
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="py-20 bg-white relative z-10"
        id="contact">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
            Get In <span className="text-orange-500">Touch</span>
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-16">
            Have a project in mind or want to collaborate? Let's talk!
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                <input type="hidden" name="website_name" value="My Portfolio" />
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2 font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name" 
                    placeholder="Enter your name"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all text-gray-600 placeholder:text-gray-400"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email" 
                    placeholder="Enter your email"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all text-gray-600 placeholder:text-gray-400"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2 font-medium">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message" 
                    rows="4"
                    placeholder="How can I help you?"
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all text-gray-600 placeholder:text-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3 border-2 border-orange-500 text-orange-500
                  rounded-2xl font-bold w-full shadow-sm hover:shadow-orange-200
                  hover:bg-orange-500 hover:text-white transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="space-y-10 flex flex-col justify-center lg:pl-10">
              <div className="flex items-start group">
                <div className="text-orange-500 text-2xl mr-4 mt-1 transition-transform group-hover:scale-110">
                  <FaMapMarkedAlt />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-0.5">Location</h3>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 font-medium hover:text-orange-500 transition-colors"
                  >
                    Idar, Gujarat, India
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="text-orange-500 text-2xl mr-4 mt-1 transition-transform group-hover:scale-110">
                  <FaEnvelope />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-0.5">Email</h3>
                  <a
                    href="mailto:manprajapati4640@gmail.com"
                    className="text-gray-500 font-medium hover:text-orange-500 transition-colors"
                  >
                    manprajapati4640@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="text-orange-500 text-2xl mr-4 mt-1 transition-transform group-hover:scale-110">
                  <FaPhone />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-0.5">Phone</h3>
                  <a
                    href="tel:+919727484626"
                    className="text-gray-500 font-medium hover:text-orange-500 transition-colors"
                  >
                    +91 97274 84626
                  </a>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="text-lg font-bold mb-4 text-gray-900 ml-1">Follow Me</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: <FaInstagram />, link: "https://www.instagram.com/xr_man__?igsh=ejRkYmlxNTEydW51" },
                    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/man-prajapati-053371396?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
                    { icon: <FaSquareFacebook />, link: "https://www.facebook.com/share/1E1WMsev4J/" },
                    { icon: <FaGithub />, link: "#" },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center
                      justify-center text-gray-600 hover:bg-orange-500 hover:text-white hover:border-orange-500
                      transition-all duration-300 shadow-sm hover:-translate-y-1"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;