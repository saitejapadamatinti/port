import React from 'react';
import { Mail, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-indigo-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl sm:text-3xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent" 
                 style={{ fontFamily: "'Poppins', sans-serif" }}>
              Siruveru Mounika
            </div>
            <p className="text-sm text-slate-300">Frontend & MERN Stack Developer</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="mailto:mounikasiriveru@gmail.com" 
               className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110">
              <Mail size={20} />
            </a>
            <a href="https://linkedin.com/in/mounika-siriveru-80a15b259" 
               target="_blank" 
               rel="noopener noreferrer"
               className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Siruveru Mounika. Built with React, Tailwind CSS & <span className="text-indigo-400">❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
