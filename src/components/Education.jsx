import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 opacity-50"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold mb-6 shadow-lg shadow-indigo-500/30">
            Academic Background
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" 
              style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Education & Training
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Education Card */}
          <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-indigo-100 hover:-translate-y-2">
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="text-white" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2" 
                      style={{ fontFamily: "'Poppins', sans-serif" }}>
                    Bachelor of Technology
                  </h3>
                  <p className="text-indigo-600 font-semibold mb-1">Computer Science & Engineering</p>
                  <p className="text-sm text-slate-500">CMR College of Engineering & Technology</p>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-indigo-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-600">Duration</span>
                  <span className="text-sm text-slate-700 font-medium">2021 - 2025</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-600">CGPA</span>
                  <span className="text-sm text-indigo-600 font-bold">7.19</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-600">Location</span>
                  <span className="text-sm text-slate-700 font-medium">Hyderabad, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* MERN Stack Training Card */}
          <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-purple-100 hover:-translate-y-2">
            <div className="p-8 sm:p-10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                  <Award className="text-white" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2" 
                      style={{ fontFamily: "'Poppins', sans-serif" }}>
                    MERN Stack Development
                  </h3>
                  <p className="text-purple-600 font-semibold mb-1">Full-Stack Web Development</p>
                  <p className="text-sm text-slate-500">JSPIDERS Training Institute</p>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-purple-100">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <p className="text-sm font-semibold text-purple-600 mb-2">Core Technologies</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-lg">MongoDB</span>
                    <span className="px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded-lg">Express.js</span>
                    <span className="px-3 py-1.5 bg-pink-100 text-pink-700 text-xs font-semibold rounded-lg">React.js</span>
                    <span className="px-3 py-1.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-lg">Node.js</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
