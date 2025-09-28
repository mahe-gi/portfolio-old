
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Clock, Users, Star, ArrowRight, BookOpen, Code, Award, Zap } from "lucide-react";

const Courses = () => {
  const [openModule, setOpenModule] = useState(null);
  
  const courses = [
    {
      title: "Complete Full Stack Development Bootcamp",
      description: "Master modern web development with React, Next.js, Node.js, and MongoDB. Build real-world projects and get job-ready in 12 weeks.",
      duration: "12 weeks",
      level: "Beginner to Advanced",
      students: "1,200+",
      rating: "4.9",
      price: "Free",
      features: ["Real Projects", "Job Assistance", "Community Support", "Lifetime Access"],
      popular: true
    },
    {
      title: "Modern JavaScript Mastery",
      description: "Deep dive into JavaScript ES6+, async programming, and modern frameworks. Perfect foundation for any web developer.",
      duration: "8 weeks",
      level: "Beginner",
      students: "800+",
      rating: "4.8",
      price: "Free",
      features: ["ES6+ Features", "Async/Await", "DOM Manipulation", "Projects"]
    },
    {
      title: "React & Next.js Professional",
      description: "Build scalable React applications with hooks, state management, and Next.js for production-ready apps.",
      duration: "10 weeks",
      level: "Intermediate",
      students: "950+",
      rating: "4.9",
      price: "Free",
      features: ["Hooks & Context", "State Management", "SSR/SSG", "Performance"]
    }
  ];
  
  const curriculum = [
    {
      title: "Frontend Foundations",
      duration: "4 weeks",
      topics: ["HTML5 & CSS3 Mastery", "JavaScript ES6+ Deep Dive", "React Fundamentals", "Tailwind CSS", "Responsive Design Principles"],
    },
    {
      title: "Backend Development",
      duration: "4 weeks", 
      topics: ["Node.js & Express.js", "RESTful API Design", "Database Design with MongoDB", "Authentication & Security", "API Testing"],
    },
    {
      title: "Full Stack Integration",
      duration: "2 weeks",
      topics: ["Frontend-Backend Connection", "State Management", "Real-time Features with Socket.io", "Performance Optimization"],
    },
    {
      title: "Advanced Topics & DevOps",
      duration: "2 weeks",
      topics: ["Docker Fundamentals", "CI/CD with GitHub Actions", "Cloud Deployment (Vercel/Netlify)", "Monitoring & Analytics"],
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Hands-on Learning",
      description: "Build 5+ real projects including e-commerce, blog system, and task manager that you can showcase in your portfolio."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join 500+ active students in our Discord community for peer learning, code reviews, and networking."
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Get certificates recognized by tech companies and build a GitHub profile that stands out to recruiters."
    },
    {
      icon: Zap,
      title: "Career Acceleration",
      description: "Resume reviews, mock interviews, and job placement assistance to help you land your dream developer job."
    }
  ];

  const stats = [
    { number: "500+", label: "Students Graduated" },
    { number: "89%", label: "Job Placement Rate" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "24/7", label: "Community Support" }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-white via-blue-50/30 to-blue-100/20">
        <div className="container-modern">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-display-2xl text-blue-900 mb-6">
              Learn{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Modern Web Development
              </span>
            </h1>
            <p className="text-body-lg max-w-3xl mx-auto mb-8 text-gray-600">
              Master full-stack web development with hands-on courses designed by industry professionals. 
              From beginner to advanced, build real projects and accelerate your tech career.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-body-sm font-medium uppercase tracking-wide text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="#courses" 
                className="btn-primary btn-lg inline-flex items-center space-x-2"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/#contact" 
                className="btn-outline btn-lg"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="section bg-white" id="courses">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="text-display-xl text-blue-900 mb-6">
              Choose Your Learning Path
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto text-gray-600">
              All courses are completely free and designed to get you job-ready with hands-on projects and industry best practices.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {courses.map((course, index) => (
              <div
                key={index}
                className={`card group hover:shadow-xl transition-all duration-300 bg-white ${
                  course.popular ? 'ring-2 ring-blue-100 relative' : ''
                }`}
              >
                {course.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="card-body space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-blue-600">
                        {course.price}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{course.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-display-sm text-blue-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-body mb-6 text-gray-600">
                      {course.description}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span>{course.students}</span>
                      </div>
                    </div>
                    
                    <div className="text-sm">
                      <span className="font-medium text-blue-900">Level: </span>
                      <span className="text-gray-600">{course.level}</span>
                    </div>
                    
                    <div className="space-y-2">
                      {course.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Link
                    href="/#contact"
                    className={`w-full ${course.popular ? 'btn-primary' : 'btn-outline'} text-center block`}
                  >
                    Enroll Now - Free
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-blue-50">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="text-display-xl text-blue-900 mb-6">
              Why Students Choose Our Courses
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto text-gray-600">
              Join thousands of developers who have transformed their careers through our comprehensive, 
              hands-on learning approach.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-display-sm text-blue-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-body text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="section bg-white" id="curriculum">
        <div className="container-modern">
          <div className="text-center mb-16">
            <h2 className="text-display-xl text-blue-900 mb-6">
              Complete Curriculum
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto text-gray-600">
              Our comprehensive 12-week program covers everything you need to become a professional full-stack developer.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-4">
            {curriculum.map((module, index) => (
              <div key={index} className="card bg-white shadow-sm">
                <button
                  className="w-full text-left card-body flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset rounded-2xl"
                  onClick={() => setOpenModule(openModule === index ? null : index)}
                  aria-expanded={openModule === index}
                  aria-controls={`module-${index}`}
                >
                  <div>
                    <h3 className="text-display-sm text-blue-900 mb-1">
                      {module.title}
                    </h3>
                    <span className="text-body-sm text-gray-600">
                      {module.duration}
                    </span>
                  </div>
                  <ArrowRight 
                    className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${
                      openModule === index ? 'rotate-90' : ''
                    }`} 
                  />
                </button>
                
                {openModule === index && (
                  <div 
                    id={`module-${index}`}
                    className="border-t border-blue-100 px-6 pb-6 pt-4"
                  >
                    <ul className="space-y-2">
                      {module.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-center space-x-3">
                          <Code className="w-4 h-4 text-blue-600 flex-shrink-0" />
                          <span className="text-body text-gray-600">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container-modern">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-display-xl text-white mb-6">
              Ready to Start Your Developer Journey?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of students who have transformed their careers through our comprehensive courses. 
              Start building real projects today - completely free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/#contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-900 border-2 border-white rounded-xl font-semibold hover:bg-blue-50 hover:border-blue-100 transition-all duration-200 space-x-2"
              >
                <span>Start Learning Today</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/#contact" 
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white border-2 border-white rounded-xl font-semibold hover:bg-white hover:text-blue-900 transition-all duration-200"
              >
                Schedule Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Courses;
