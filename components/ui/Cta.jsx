"use client";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";

const Cta = () => {
  return (
    <section className="section bg-gradient-to-br from-blue-900 to-blue-800 text-white">
      <div className="container-modern">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-modern-lg">
            <h2 className="text-display-xl text-white mb-6">
              Stay updated about my courses
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-12">
              Get the latest insights and updates about new courses, tech trends, and development tips 
              straight to your inbox.
            </p>
            
            {/* Newsletter Form */}
            <div className="max-w-md mx-auto mb-12">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/30 backdrop-blur-sm"
                  required
                />
                <button className="btn-primary bg-white text-blue-900 hover:bg-blue-50 border-white">
                  Subscribe
                </button>
              </div>
            </div>
            
            {/* Contact CTA */}
            <div className="space-y-6">
              <p className="text-blue-100">
                Ready to start your development journey or have a project in mind?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/#contact" 
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-900 border-2 border-white rounded-xl font-semibold hover:bg-blue-50 hover:border-blue-100 transition-all duration-200 space-x-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Get in touch</span>
                </Link>
                <Link 
                  href="/courses" 
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white border-2 border-white/20 rounded-xl font-semibold hover:bg-white/20 hover:border-white/40 transition-all duration-200 space-x-2"
                >
                  <span>Browse courses</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
