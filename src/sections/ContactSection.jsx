import React, { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully 🚀");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="min-h-screen py-16 px-6 md:px-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 to-black text-white"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
         Contact Me
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Side - Contact Info */}
        <div className="flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
          <p className="text-gray-300 mb-6">
            I’m always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions. Let’s connect!
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-3">
              <span className="text-cyan-400">📍</span> Ahmedabad, India
            </p>
            <p className="flex items-center gap-3">
              <span className="text-cyan-400">📧</span>{" "}
              kartikpatel@example.com
            </p>
            <p className="flex items-center gap-3">
              <span className="text-cyan-400">📞</span> +91 98765 43210
            </p>
          </div>

          {/* Social Media */}
          <div className="flex gap-5 mt-6">
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-400 text-2xl transition"
            >
              🌐
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-400 text-2xl transition"
            >
              🐦
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-400 text-2xl transition"
            >
              💼
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-cyan-400 text-2xl transition"
            >
              📸
            </a>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-700"
        >
          <div className="mb-5">
            <label className="block text-gray-300 mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div className="mb-5">
            <label className="block text-gray-300 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <div className="mb-5">
            <label className="block text-gray-300 mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white focus:border-cyan-400 focus:outline-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
