"use client";
import { Heart, ArrowUp, Mail, Github, Linkedin, Youtube, Twitter, Instagram } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Youtube, href: "https://youtube.com/@techwithmahe", label: "YouTube" },
    { icon: Twitter, href: "https://twitter.com/techwithmahe", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/in/mahesh-ch", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/techwithmahe", label: "Instagram" },
    { icon: Github, href: "https://github.com/mahe-gi", label: "GitHub" },
  ];

  const footerLinks = {
    resources: [
      { name: "Home", href: "/" },
      { name: "About", href: "/#about" },
      { name: "Courses", href: "/courses" },
      { name: "Projects", href: "/projects" },
      { name: "Contact", href: "/#contact" }
    ]
  };

  return (
    <footer className="bg-blue-900 text-blue-100 overflow-hidden">
      <div className="container-modern section">
        
        {/* Newsletter Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-display-lg text-white mb-6">
            Join the newsletter
          </h2>
          <p className="text-body-lg mb-8 text-blue-200">
            Get the latest insights and updates straight to your inbox.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-blue-800 border border-blue-700 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
                required
              />
              <button className="btn-primary btn-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <Logo />
            </div>
            <p className="text-blue-200 mb-6 max-w-md">
              <a href="mailto:chmahesh.dev@gmail.com" className="text-blue-300 hover:text-blue-100 transition-colors">
                chmahesh.dev@gmail.com
              </a>
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-semibold mb-6">Socials</h4>
            <div className="space-y-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-blue-200 hover:text-white transition-colors text-sm group"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-blue-200 text-sm">
              &copy; {currentYear} Ch Mahesh. All rights reserved.
            </div>
            <div className="flex items-center text-blue-200 text-sm">
              Built with
              <Heart className="w-4 h-4 text-red-400 mx-1" />
              using Next.js & Tailwind CSS
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-110 z-10"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
