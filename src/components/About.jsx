import React from 'react';
import { Code, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Proficient in MERN stack with hands-on project experience"
    },
    {
      icon: Briefcase,
      title: "Problem Solver",
      description: "Translating complex requirements into elegant solutions"
    },
    {
      icon: GraduationCap,
      title: "Continuous Learner",
      description: "Always exploring new technologies and best practices"
    },
    {
      icon: Award,
      title: "Quality Focused",
      description: "Committed to writing clean, maintainable code"
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold mb-6 shadow-lg shadow-indigo-500/30">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" 
              style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Crafting Digital Experiences
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate Full-Stack Developer specializing in building modern web applications. 
            With expertise in React.js and the MERN stack, I transform ideas into responsive, 
            user-friendly digital solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="group bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-indigo-500/30">
                <item.icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
