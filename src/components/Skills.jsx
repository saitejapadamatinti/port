import React from 'react';

export default function Skills() {
  const skills = {
    "Frontend": ["HTML", "CSS", "JavaScript", "React.js", "TypeScript", "Redux Toolkit"],
    "Backend": ["Node.js", "Express.js", "RESTful APIs"],
    "Database": ["MongoDB", "MySQL"],
    "Languages": ["Python", "JavaScript"],
    "Concepts": ["OOP", "Responsive Design", "State Management"]
  };

  const categoryColors = {
    "Frontend": "from-indigo-600 to-purple-600",
    "Backend": "from-purple-600 to-pink-600",
    "Database": "from-pink-600 to-rose-600",
    "Languages": "from-blue-600 to-indigo-600",
    "Concepts": "from-indigo-600 to-blue-600"
  };

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/2 h-full opacity-5">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold mb-6 shadow-lg shadow-indigo-500/30">
            Technical Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" 
              style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], index) => (
            <div
              key={category}
              className="group bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 sm:p-8 border border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-6">
                <div className={`inline-block px-4 py-2 bg-gradient-to-r ${categoryColors[category]} text-white rounded-full text-sm font-bold shadow-lg mb-4`}>
                  {category}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-2 bg-white text-slate-700 rounded-lg text-sm font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 border border-indigo-100 hover:border-indigo-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
