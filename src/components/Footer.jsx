import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-6 px-6 md:px-20 border-t border-gray-700">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Side - Text */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} Kartik Patel. All Rights Reserved.
        </p>

        {/* Right Side - Social Links */}
        <div className="flex gap-5 text-lg">
          <a
            href="#"
            className="hover:text-cyan-400 transition"
            aria-label="GitHub"
          >
            🐱
          </a>
          <a
            href="#"
            className="hover:text-cyan-400 transition"
            aria-label="LinkedIn"
          >
            💼
          </a>
          <a
            href="#"
            className="hover:text-cyan-400 transition"
            aria-label="Twitter"
          >
            🐦
          </a>
          <a
            href="#"
            className="hover:text-cyan-400 transition"
            aria-label="Instagram"
          >
            📸
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
