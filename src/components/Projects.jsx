import React, { useState } from 'react';
import { ExternalLink, ChevronRight } from 'lucide-react';

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      title: "Fashion eCommerce Platform",
      description: "A scalable React + TypeScript eCommerce application with Redux Toolkit state management.",
      features: [
        "Shopping cart & checkout system",
        "User authentication & order history",
        "Dynamic routing with React Router",
        "Form validation & reusable components"
      ],
      tech: ["React", "TypeScript", "Redux Toolkit", "React Router"]
    },
    {
      title: "EXIST! Social Media",
      description: "Full-stack social media platform focused on user privacy and meaningful interactions.",
      features: [
        "User authentication & profile management",
        "Real-time chat functionality",
        "Content posting & sharing",
        "Screen time monitoring"
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"]
    }
  ];

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 opacity-50"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold mb-6 shadow-lg shadow-indigo-500/30">
            Recent Work
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" 
              style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
            Showcasing my journey in building scalable, user-centric web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-indigo-100 hover:border-indigo-300 hover:-translate-y-2"
            >
              <div className="p-8 sm:p-10">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors"
                      style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {project.title}
                  </h3>
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12 shadow-lg shadow-indigo-500/30">
                    <ExternalLink className="text-white" size={20} />
                  </div>
                </div>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-3 mb-6">
                  <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">Key Features</p>
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <ChevronRight 
                        className="text-indigo-600 flex-shrink-0 mt-0.5" 
                        size={18} 
                      />
                      <span className="text-sm text-slate-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                        i % 4 === 0 ? 'bg-indigo-100 text-indigo-700' :
                        i % 4 === 1 ? 'bg-purple-100 text-purple-700' :
                        i % 4 === 2 ? 'bg-pink-100 text-pink-700' :
                        'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
