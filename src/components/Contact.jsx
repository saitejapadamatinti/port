import React from 'react';
import { Mail, Linkedin, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <span className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold mb-6 shadow-lg shadow-indigo-500/30">
          Let's Connect
        </span>
        
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" 
            style={{ fontFamily: "'Poppins', sans-serif" }}>
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Ready to Build Something Amazing?
          </span>
        </h2>
        
        <p className="text-lg sm:text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto">
          I'm currently seeking opportunities as a Frontend Developer or MERN Stack Developer.
          Let's discuss how I can contribute to your team's success.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-12 max-w-2xl mx-auto">
          <a href="mailto:mounikasiriveru@gmail.com" 
             className="group relative px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 hover:scale-105 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center justify-center gap-3">
              <Mail size={22} />
              <span className="text-base sm:text-lg">Send Email</span>
            </div>
          </a>
          
          <a href="https://linkedin.com/in/mounika-siriveru-80a15b259" 
             target="_blank" 
             rel="noopener noreferrer"
             className="px-6 sm:px-8 py-4 sm:py-5 bg-white border-2 border-indigo-600 text-indigo-600 rounded-2xl font-semibold shadow-lg hover:bg-indigo-600 hover:text-white transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3">
            <Linkedin size={22} />
            <span className="text-base sm:text-lg">LinkedIn</span>
          </a>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
            <Mail className="mx-auto mb-3 text-indigo-600" size={28} />
            <p className="text-sm font-semibold text-slate-700 mb-1">Email</p>
            <a href="mailto:mounikasiriveru@gmail.com" className="text-xs text-indigo-600 hover:underline break-all">
              mounikasiriveru@gmail.com
            </a>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
            <Phone className="mx-auto mb-3 text-purple-600" size={28} />
            <p className="text-sm font-semibold text-slate-700 mb-1">Phone</p>
            <a href="tel:+918688272145" className="text-xs text-purple-600 hover:underline">
              +91 86882 72145
            </a>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-indigo-50 rounded-xl p-6 border border-pink-100">
            <MapPin className="mx-auto mb-3 text-pink-600" size={28} />
            <p className="text-sm font-semibold text-slate-700 mb-1">Location</p>
            <p className="text-xs text-pink-600">
              Hyderabad, India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
