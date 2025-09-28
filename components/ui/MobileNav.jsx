"use client";
import { Sheet, SheetContent, SheetTrigger } from "./sheet";
import { Menu, X, Mail, Github, Linkedin } from "lucide-react";
import { useState } from "react";
import Nav from "./Nav";
import Logo from "./Logo";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5 text-blue-600" />
        </button>
      </SheetTrigger>
      
      <SheetContent 
        side="right" 
        className="w-full sm:w-80 bg-white backdrop-blur-sm border-l border-blue-200 p-0"
      >
        <div className="flex items-center justify-between p-6 border-b border-blue-200">
          <Logo />
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            <X className="w-5 h-5 text-blue-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <Nav
            containerStyles="flex flex-col space-y-4"
            linkStyles="text-lg font-medium text-blue-700 hover:text-blue-900 transition-colors duration-200 py-2 border-b border-blue-100 hover:border-blue-200"
            underlineStyles=""
          />
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="pt-6 border-t border-blue-200">
            <div className="flex justify-center space-x-4">
              <a href="mailto:chmahesh.dev@gmail.com" className="p-2 text-blue-600 hover:text-blue-700 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="https://github.com/mahe-gi" className="p-2 text-blue-600 hover:text-blue-700 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/mahesh-ch" className="p-2 text-blue-600 hover:text-blue-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
