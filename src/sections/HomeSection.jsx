import React from "react";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";
import reactLogo from '../assets/react.svg'
const HomeSection = () => {
  return (
    <section
      id="home"
      className="w-full min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-6 md:px-16"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Social Media (Left Side) */}
        <div className="hidden md:flex flex-col items-center space-y-6 col-span-1">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-icon">
            <Github size={28} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="social-icon">
            <Linkedin size={28} />
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="social-icon">
            <Twitter size={28} />
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="social-icon">
            <Instagram size={28} />
          </a>
        </div>

        {/* Personal Details (Center) */}
        <div className="col-span-6 text-center md:text-left space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-cyan-400">
            Kartik Patel
          </h2>
          <h3 className="text-lg md:text-2xl font-semibold text-gray-300">
            Full Stack Developer
          </h3>
          <p className="text-gray-400 max-w-lg">
            I am a passionate Full Stack Developer with expertise in building
            scalable web applications using modern technologies. I love solving
            complex problems and designing interactive user experiences.
          </p>

          <div className="mt-6 flex justify-center md:justify-start space-x-4">
            <a
              href="#portfolio"
              className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-full transition shadow-lg"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="px-6 py-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 rounded-full transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Profile Image (Right Side) */}
        <div className="col-span-5 flex justify-center md:justify-end">
          <img
            src={reactLogo}
            alt="Profile"
            className="w-64 md:w-80 lg:w-96 rounded-2xl shadow-2xl profile-img"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
