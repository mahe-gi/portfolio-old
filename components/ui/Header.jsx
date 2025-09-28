"use client";
import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out backdrop-blur-sm border-b
        ${isScrolled 
          ? 'bg-white/95 shadow-sm border-blue-200/60 py-3' 
          : 'bg-white/80 shadow-sm border-blue-100/40 py-4'}
      `}
    >
      <div className="container-modern">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Nav
              containerStyles="flex items-center space-x-8"
              linkStyles="relative text-blue-600 hover:text-blue-900 font-medium text-sm tracking-wide transition-colors duration-200 group"
              underlineStyles="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
            />
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <MobileNav />
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
