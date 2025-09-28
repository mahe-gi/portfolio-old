import React from "react";
import { ArrowRight, Github, ExternalLink, Code, Calendar, Users } from "lucide-react";

export const metadata = {
  title: 'Projects - Showcase of Development Work',
  description: 'Explore my portfolio of web applications, educational content, and open source contributions. From full-stack applications to learning resources.',
};

const Projects = () => {
  const featuredProjects = [
    {
      title: "Full Stack E-commerce Platform",
      description: "Complete e-commerce solution with React, Node.js, and MongoDB. Features include payment integration, inventory management, and admin dashboard.",
      image: "/work/4.png",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/mahe-gi",
      demo: "#",
      featured: true
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates, team collaboration features, and progress tracking.",
      image: "/work/portfolio.png",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      github: "https://github.com/mahe-gi",
      demo: "#",
      featured: true
    },
    {
      title: "Learning Management System",
      description: "Educational platform for course delivery with video streaming, progress tracking, and interactive assignments.",
      image: "/work/blog.png",
      tags: ["React", "Express", "MySQL", "AWS"],
      github: "https://github.com/mahe-gi",
      demo: "#",
      featured: true
    }
  ];

  const allProjects = [
    {
      title: "Weather Dashboard",
      description: "Real-time weather application with location-based forecasts",
      tags: ["React", "API", "Charts"],
      github: "https://github.com/mahe-gi",
      demo: "#"
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio with modern design and animations",
      tags: ["Next.js", "Tailwind", "Framer Motion"],
      github: "https://github.com/mahe-gi",
      demo: "#"
    },
    {
      title: "Chat Application",
      description: "Real-time messaging app with socket.io integration",
      tags: ["React", "Socket.io", "Node.js"],
      github: "https://github.com/mahe-gi",
      demo: "#"
    },
    {
      title: "Blog CMS",
      description: "Content management system for bloggers",
      tags: ["Next.js", "Prisma", "PostgreSQL"],
      github: "https://github.com/mahe-gi",
      demo: "#"
    }
  ];

  const stats = [
    { icon: Code, number: "50+", label: "Projects Built" },
    { icon: Github, number: "30+", label: "Repositories" },
    { icon: Users, number: "500+", label: "Students Helped" },
    { icon: Calendar, number: "3+", label: "Years Experience" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-blue-50 via-white to-blue-100/30">
        <div className="container-modern">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-display-2xl text-blue-900 mb-6">
              My{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-body-lg max-w-3xl mx-auto mb-12 text-gray-600">
              A showcase of web applications, educational content, and open source contributions 
              I've built to help solve real-world problems and teach modern development practices.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-body-sm font-medium uppercase tracking-wide text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section bg-white">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="text-display-xl text-blue-900 mb-6">
              Featured Projects
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto text-gray-600">
              Here are some of my most impactful projects that showcase full-stack development skills and problem-solving abilities.
            </p>
          </div>

          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="relative w-full h-80 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
                
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div>
                    <h3 className="text-display-md text-blue-900 mb-4">
                      {project.title}
                    </h3>
                    <p className="text-body-lg mb-6 text-gray-600">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-lg font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="btn-outline inline-flex items-center space-x-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Code</span>
                    </a>
                    <a
                      href={project.demo}
                      className="btn-primary inline-flex items-center space-x-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="section bg-blue-50">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="text-display-xl text-blue-900 mb-6">
              More Projects
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto text-gray-600">
              Additional projects that demonstrate various aspects of web development and problem-solving.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {allProjects.map((project, index) => (
              <div
                key={index}
                className="card group hover:shadow-lg transition-all duration-300 bg-white"
              >
                <div className="card-body space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-display-sm text-blue-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-2 ml-4">
                      <a
                        href={project.github}
                        className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="View source code"
                      >
                        <Github className="w-4 h-4 text-blue-600" />
                      </a>
                      <a
                        href={project.demo}
                        className="p-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                        aria-label="View live demo"
                      >
                        <ExternalLink className="w-4 h-4 text-blue-600" />
                      </a>
                    </div>
                  </div>
                  
                  <p className="text-body text-gray-600">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-md font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://github.com/mahe-gi"
              className="btn-primary btn-lg inline-flex items-center space-x-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View All on GitHub</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container-modern">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-display-xl text-white mb-6">
              Have a project in mind?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let's collaborate and build something amazing together. I'm always excited to work on new challenges.
            </p>
            <a
              href="/#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-900 border-2 border-white rounded-xl font-semibold hover:bg-blue-50 hover:border-blue-100 transition-all duration-200 space-x-2 text-lg"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
