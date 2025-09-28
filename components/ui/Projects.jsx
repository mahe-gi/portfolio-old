"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ExternalLink, Star, GitFork } from "lucide-react";

const projects = [
  {
    name: "Full Stack E-commerce Platform",
    description: "Complete e-commerce solution with authentication, payments, admin dashboard, and real-time features. Built for scalability and performance.",
    image: "/work/bookstore.png",
    link: "#",
    github: "#",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "Socket.io"],
    stats: { stars: 124, forks: 32 },
    featured: true
  },
  {
    name: "Modern Blog & CMS",
    description: "Scalable blog platform with markdown support, comments, SEO optimization, and headless CMS integration.",
    image: "/work/blog.png",
    link: "#",
    github: "#",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    stats: { stars: 89, forks: 24 }
  },
  {
    name: "Developer Portfolio",
    description: "Professional portfolio showcasing projects, skills, and experience with modern animations and responsive design.",
    image: "/work/portfolio.png",
    link: "#",
    github: "#",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    stats: { stars: 156, forks: 45 }
  },
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="section bg-gray-50" id="projects">
      <div className="container-custom">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world applications demonstrating modern development practices and industry standards
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`card-hover group ${project.featured ? 'lg:col-span-2' : ''}`}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-xl">
                <Image 
                  src={project.image} 
                  alt={project.name}
                  width={600}
                  height={300}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 flex space-x-3">
                    <Link 
                      href={project.link}
                      className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                      <ExternalLink size={16} />
                    </Link>
                    <Link 
                      href={project.github}
                      className="flex items-center justify-center w-10 h-10 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                      <Github size={16} />
                    </Link>
                  </div>
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="card-body">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    {project.name}
                  </h3>
                  {project.stats && (
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Star size={14} />
                        <span>{project.stats.stars}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <GitFork size={14} />
                        <span>{project.stats.forks}</span>
                      </div>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* TeChStack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {/* Links */}
                <div className="flex space-x-4">
                  <Link 
                    href={project.link}
                    className="flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </Link>
                  <Link 
                    href={project.github}
                    className="flex items-center text-gray-600 hover:text-gray-900 font-medium transition-colors"
                  >
                    <Github size={16} className="mr-2" />
                    Source Code
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More CTA */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/projects">
            <button className="btn-secondary btn-lg">
              View All Projects
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;