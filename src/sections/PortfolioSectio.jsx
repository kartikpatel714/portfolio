import React, { useState } from "react";

const PortfolioSection = () => {
  const [activeTab, setActiveTab] = useState("website");
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = {
    website: [
      {
        title: "E-Commerce Platform",
        desc: "Full-stack e-commerce app with payment gateway integration and product management.",
        img: "https://images.unsplash.com/photo-1580983559367-0dc2f8934365?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
        link: "https://example.com/ecommerce",
      },
      {
        title: "Portfolio Website",
        desc: "Personal portfolio with animations and responsive design.",
        img: "https://images.unsplash.com/photo-1453928582365-b6ad33cbcf64?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        tech: ["React", "TailwindCSS"],
        link: "https://example.com/portfolio",
      },
    ],
    app: [
      {
        title: "Task Manager App",
        desc: "Cross-platform mobile app to manage tasks and boost productivity.",
        img: "https://plus.unsplash.com/premium_photo-1681487867978-1b83ce2625c5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        tech: ["React Native", "Firebase"],
        link: "https://example.com/task-app",
      },
      {
        title: "Chat Application",
        desc: "Real-time chat app with socket.io and authentication.",
        img: "https://plus.unsplash.com/premium_photo-1720551256983-445d23d516b2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        tech: ["Node.js", "Socket.io", "MongoDB"],
        link: "https://example.com/chat-app",
      },
    ],
    other: [
      {
        title: "API Service",
        desc: "REST API built with Node.js and PostgreSQL for business applications.",
        img: "https://media.istockphoto.com/id/1208498558/photo/api-application-programming-interface-connect-services-on-internet-and-allow-network-data.webp?a=1&b=1&s=612x612&w=0&k=20&c=M5VWnNrnxs1A1MuJdArF-d1gwO15JhCC6N1Qs61oNMg=",
        tech: ["Node.js", "PostgreSQL", "Express"],
        link: "https://example.com/api-service",
      },
      {
        title: "Automation Script",
        desc: "Python script for automated data collection and processing.",
        img: "https://media.istockphoto.com/id/2219491241/photo/artificial-intelligence-and-mobile-technology-concept-man-using-smartphone-for-ai-search.webp?a=1&b=1&s=612x612&w=0&k=20&c=F9mQm9QjStVTGqfwmLvR-xU2PYbfQH4ggyEwGdAKAmI=",
        tech: ["Python", "Pandas"],
        link: "https://example.com/automation",
      },
    ],
  };

  return (
    <section
      id="portfolio"
      className="w-full min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white px-6 md:px-16 py-16"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 relative inline-block portfolio-title">
          Portfolio
        </h2>

        {/* Tabs */}
        <div className="flex justify-center space-x-6 mb-10">
          {["website", "app", "other"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full transition font-medium ${
                activeTab === tab
                  ? "bg-cyan-500 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects[activeTab].map((project, index) => (
            <div
              key={index}
              className="project-card p-4 bg-gray-800 rounded-xl shadow-lg hover:shadow-cyan-500/40 transition"
              onClick={() => setSelectedProject(project)}
            >
              <img
                src={project.img}
                alt={project.title}
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />
              <h3 className="text-xl font-semibold text-cyan-400">
                {project.title}
              </h3>
              <p className="text-gray-400 mt-2 line-clamp-2">{project.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black-200 bg-opacity-70 flex justify-center items-center z-50 animate-fadeIn">
          <div className="bg-gray-900 p-6 rounded-2xl max-w-lg w-full relative shadow-xl animate-scaleUp">
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-cyan-400 text-2xl"
              onClick={() => setSelectedProject(null)}
            >
              &times;
            </button>

            {/* Project Info */}
            <img
              src={selectedProject.img}
              alt={selectedProject.title}
              className="rounded-lg mb-4 w-full h-56 object-cover"
            />
            <h3 className="text-2xl font-bold text-cyan-400">
              {selectedProject.title}
            </h3>
            <p className="text-gray-300 mt-2">{selectedProject.desc}</p>

            <div className="mt-4">
              <h4 className="text-lg font-semibold text-cyan-300">
                Technologies:
              </h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedProject.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gray-800 text-cyan-400 rounded-full text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-full transition shadow-lg"
              >
                View Project
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
