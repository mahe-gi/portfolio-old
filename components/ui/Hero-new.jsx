"use client";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Modern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/20 to-white dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900"></div>
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.02]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(51,65,85) 2px, transparent 0)',
          backgroundSize: '60px 60px'
        }}
      ></div>
      
      <div className="container-modern relative z-10">
        <div className="text-center max-w-5xl mx-auto animate-fade-in">
          
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-full mb-8 border border-slate-200 dark:border-slate-700/50">
            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></div>
            Full Stack Developer & Educator
          </div>
          
          {/* Main Heading */}
          <h1 className="text-display-2xl text-slate-900 dark:text-slate-100 mb-8 leading-tight">
            Teaching developers to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              upskill themselves
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-body-lg max-w-3xl mx-auto mb-12">
            I help aspiring developers become industry-ready full stack engineers through 
            hands-on courses, production-level projects, and open source contributions.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">500+</div>
              <div className="text-body-sm font-medium uppercase tracking-wide">Students Taught</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">50+</div>
              <div className="text-body-sm font-medium uppercase tracking-wide">Projects Built</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">3+</div>
              <div className="text-body-sm font-medium uppercase tracking-wide">Years Teaching</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">95%</div>
              <div className="text-body-sm font-medium uppercase tracking-wide">Success Rate</div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              href="/courses" 
              className="btn-primary btn-lg group"
            >
              Explore Courses
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button 
              onClick={handleScrollToAbout}
              className="btn-outline btn-lg"
            >
              Learn More About Me
            </button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a 
              href="mailto:chmahesh.dev@gmail.com" 
              className="p-3 bg-slate-100 dark:bg-slate-800/60 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100" />
            </a>
            <a 
              href="https://github.com/mahe-gi" 
              className="p-3 bg-slate-100 dark:bg-slate-800/60 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100" />
            </a>
            <a 
              href="https://linkedin.com/in/mahesh-ch" 
              className="p-3 bg-slate-100 dark:bg-slate-800/60 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;