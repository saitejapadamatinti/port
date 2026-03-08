import React from 'react';
import { Mail, Linkedin, Github, ChevronRight } from 'lucide-react';

export default function Hero({ scrollToSection }) {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        <div className="space-y-6 animate-in fade-in duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg shadow-indigo-500/10 border border-indigo-100" 
               style={{ animationDelay: '200ms' }}>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-slate-600">Available for Opportunities</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight" 
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                animationDelay: '400ms'
              }}>
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Siruveru Mounika
            </span>
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-3 text-lg sm:text-xl md:text-2xl font-semibold text-slate-700"
               style={{ animationDelay: '600ms' }}>
            <span>Frontend Developer</span>
            <span className="text-indigo-600">•</span>
            <span>MERN Stack Developer</span>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4"
             style={{ animationDelay: '800ms' }}>
            Building responsive, scalable web applications with React.js, Node.js, and modern web technologies.
            Passionate about creating exceptional user experiences.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 pt-6"
             style={{ animationDelay: '1000ms' }}>
          <button 
            onClick={() => scrollToSection('contact')}
            className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-semibold shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2">
            <span>Get In Touch</span>
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          
          <button 
            onClick={() => scrollToSection('projects')}
            className="px-8 py-4 bg-white/80 backdrop-blur-sm text-indigo-600 rounded-full font-semibold border-2 border-indigo-200 hover:border-indigo-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            View My Work
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 pt-8"
             style={{ animationDelay: '1200ms' }}>
          <a href="https://linkedin.com/in/mounika-siriveru-80a15b259" 
             target="_blank" 
             rel="noopener noreferrer"
             className="p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-indigo-50 text-indigo-600">
            <Linkedin size={24} />
          </a>
          <a href="mailto:mounikasiriveru@gmail.com" 
             className="p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-indigo-50 text-indigo-600">
            <Mail size={24} />
          </a>
          <a href="https://github.com" 
             target="_blank" 
             rel="noopener noreferrer"
             className="p-4 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-indigo-50 text-indigo-600">
            <Github size={24} />
          </a>
        </div>
      </div>
    </section>
  );
}
