import React from "react";
import reactLogo from "../assets/react.svg";
const AboutSection = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-6 md:px-16 py-16"
    >
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Side - Image */}
        <div className="col-span-5 flex justify-center md:justify-start">
          <img
            src={reactLogo}
            alt="About Me"
            className="w-72 md:w-96 rounded-2xl shadow-2xl about-img"
          />
        </div>

        {/* Right Side - Text */}
        <div className="col-span-7 space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold relative inline-block about-title">
            About Me
          </h2>
          <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto md:mx-0">
            Hi, I’m{" "}
            <span className="text-cyan-400 font-semibold">Kartik Patel</span>, a
            passionate{" "}
            <span className="text-cyan-300">Full Stack Developer</span> with a
            knack for building robust and scalable web applications. With
            hands-on experience in{" "}
            <span className="text-cyan-400">Node.js, React, PostgreSQL</span>{" "}
            and modern tools, I create user-friendly, secure, and optimized
            solutions.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-6 text-gray-300">
            <div>
              <h3 className="text-lg font-semibold text-cyan-400">
                Experience
              </h3>
              <p>3+ Years in Web Development</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-cyan-400">Education</h3>
              <p>B.Tech – Parul University</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-cyan-400">Location</h3>
              <p>India</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-cyan-400">Freelance</h3>
              <p>Available</p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-block mt-8 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-full transition shadow-lg"
          >
            Let’s Connect
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
