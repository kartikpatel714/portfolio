import React, { useState } from "react";

const BlogSection = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    {
      id: 1,
      title: "Mastering Full Stack Development",
      date: "Sept 15, 2025",
      excerpt: "Learn how to build scalable and secure apps with MERN stack...",
      content:
        "In this blog, we dive into the full-stack ecosystem, exploring best practices for backend with Node.js and frontend with React. You'll learn deployment strategies, database optimization, and more.",
      image: "https://images.unsplash.com/photo-1654375408506-382720d3e05f?q=80&w=1930&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      title: "10 Tips for Writing Clean Code",
      date: "Sept 05, 2025",
      excerpt:
        "Writing clean and maintainable code is essential for long-term success...",
      content:
        "Clean code principles are vital for teamwork and scaling projects. We'll cover naming conventions, modularization, and testing strategies that every developer should follow.",
      image: "https://plus.unsplash.com/premium_photo-1661331617718-e99db3b0e64f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      title: "Why UI/UX Matters for Developers",
      date: "Aug 20, 2025",
      excerpt: "Great UI/UX is not just for designers—it helps developers too...",
      content:
        "Developers with UI/UX awareness can build better products. This blog explains core UX principles and how to apply them in React, Tailwind, and modern design workflows.",
      image: "https://plus.unsplash.com/premium_photo-1661344364575-f7307e061c3b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section
      id="blogs"
      className="min-h-screen py-16 px-6 md:px-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 to-black text-white"
    >
      {/* <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        📖 My Blogs
      </h2> */}

      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 relative inline-block portfolio-title">
          Blogs
        </h2>
      </div>

      {/* Blog Cards - Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-gray-800 rounded-xl shadow-lg hover:shadow-cyan-500/40 border border-gray-700 hover:border-cyan-400 transition duration-300 cursor-pointer flex flex-col"
            onClick={() => setSelectedBlog(blog)}
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="rounded-t-xl w-full h-48 object-cover"
            />
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
              <p className="text-gray-400 text-sm mt-1">{blog.date}</p>
              <p className="mt-3 text-gray-300 flex-grow">{blog.excerpt}</p>
              <span className="text-cyan-400 mt-3 inline-block font-medium">
                Read More →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Blog Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80 backdrop-blur-sm">
          <div className="bg-gray-900 rounded-xl shadow-xl max-w-3xl w-full p-8 relative border border-cyan-400 mx-4">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
              onClick={() => setSelectedBlog(null)}
            >
              ✕
            </button>
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className="rounded-lg w-full h-60 object-cover mb-6"
            />
            <h2 className="text-2xl font-bold mb-2 text-cyan-400">
              {selectedBlog.title}
            </h2>
            <p className="text-sm text-gray-400 mb-4">{selectedBlog.date}</p>
            <p className="text-gray-200 leading-relaxed">
              {selectedBlog.content}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default BlogSection;
