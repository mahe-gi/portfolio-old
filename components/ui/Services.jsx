"use client";
import { Code, GraduationCap, Users, BookOpen, ArrowRight, Star } from "lucide-react";

const coursesData = [
  {
    title: "Complete Full Stack Development",
    description: "Master modern web development with React, Next.js, Node.js, and MongoDB. Build real-world projects that get you job-ready.",
    features: ["Real Projects", "Job Assistance", "Community Support"],
    rating: "4.9",
    students: "1,200+",
    level: "Beginner to Advanced",
    duration: "12 weeks"
  },
  {
    title: "Modern JavaScript Bootcamp",
    description: "Deep dive into JavaScript ES6+, async programming, and modern frameworks. From basics to advanced concepts.",
    features: ["ES6+ Features", "Async/Await", "DOM Manipulation"],
    rating: "4.8",
    students: "800+",
    level: "Beginner",
    duration: "8 weeks"
  },
  {
    title: "React & Next.js Mastery",
    description: "Build scalable React applications with hooks, state management, and Next.js for production-ready apps.",
    features: ["Hooks & Context", "State Management", "SSR/SSG"],
    rating: "4.9",
    students: "950+",
    level: "Intermediate",
    duration: "10 weeks"
  }
];

const Services = () => {
  return (
    <section className="section bg-blue-50" id="courses">
      <div className="container-modern">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-display-xl text-blue-900 mb-6">
            Teaching developers to upskill themselves.
          </h2>
          <p className="text-body-lg max-w-3xl mx-auto text-gray-600">
            Join me as we break down the essentials of modern web development, JavaScript, and React. 
            Whether you're just starting out or looking to level up, these courses are built to help 
            you navigate real-world tech challenges with confidence.
          </p>
        </div>

        {/* Course Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto">
              <Star className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-display-sm text-blue-900">
              Widely acclaimed courses
            </h3>
            <p className="text-body text-gray-600">
              Join thousands who have benefitted from my courses, backed by thousands of positive reviews.
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-display-sm text-blue-900">
              Latest tech trends content
            </h3>
            <p className="text-body text-gray-600">
              Regular updates and sessions to keep you updated with the latest technological advancements.
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-display-sm text-blue-900">
              Free access to knowledge
            </h3>
            <p className="text-body text-gray-600">
              All course materials are completely free to access, making quality education accessible to everyone.
            </p>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {coursesData.map((course, index) => (
            <div
              key={index}
              className="card group cursor-pointer hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-body space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span>{course.rating}</span>
                      <span>•</span>
                      <span>{course.students} students</span>
                    </div>
                    <h3 className="text-display-sm text-blue-900 mb-3 group-hover:text-blue-700 transition-colors">
                      {course.title}
                    </h3>
                  </div>
                </div>
                
                <p className="text-body text-gray-600">
                  {course.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {course.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-lg font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{course.level}</span>
                    <span>{course.duration}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-blue-600 dark:text-blue-400 text-sm font-medium group-hover:text-blue-700 transition-colors pt-2">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="/courses" 
            className="btn-primary btn-lg inline-flex items-center space-x-2"
          >
            <span>Explore courses</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;