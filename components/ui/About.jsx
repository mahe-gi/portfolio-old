"use client";
import { CheckCircle, Code, Users, BookOpen, Award, GraduationCap, Briefcase, Heart, Mic } from "lucide-react";

const About = () => {
  const expertiseAreas = [
    {
      icon: GraduationCap,
      title: "Educator and mentor",
      description: "Has educated thousands of developers, sharing in-depth knowledge and expertise in modern web technologies."
    },
    {
      icon: Briefcase,
      title: "Full-stack consultant",
      description: "Provides insightful consultancy to companies embarking on their digital transformation journeys."
    },
    {
      icon: Mic,
      title: "Community leader & speaker",
      description: "Renowned for exceptional community leadership and engaging as a speaker at tech meetups and conferences."
    },
    {
      icon: Heart,
      title: "Empathy and professionalism",
      description: "Known for a unique blend of empathetic understanding and professional acumen in approach to work and life."
    }
  ];

  const achievements = [
    { number: "500+", label: "Students Trained" },
    { number: "50+", label: "Projects Built" },
    { number: "3+", label: "Years Teaching" },
    { number: "95%", label: "Success Rate" },
  ];

  return (
    <section className="section bg-white" id="about">
      <div className="container-modern">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Main Content */}
          <div className="space-modern-lg animate-fade-in">
            <p className="text-body-lg max-w-3xl mx-auto text-gray-600">
              Full Stack Developer and Educator passionate about building modern applications 
              and helping developers grow their skills through hands-on learning experiences.
            </p>
          </div>

          {/* Expertise Areas */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mt-20 animate-slide-up">
            {expertiseAreas.map((area, index) => (
              <div
                key={index}
                className="text-left group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <area.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-display-sm text-blue-900 mb-3">
                      {area.title}
                    </h3>
                    <p className="text-body text-gray-600">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
                  {achievement.number}
                </div>
                <div className="text-body-sm font-medium uppercase tracking-wide text-gray-600">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
