import React from "react";
import Link from "next/link";

const blogPosts = [
  {
    title: "Getting Started with React and Next.js",
    excerpt: "Learn the fundamentals of building modern web applications with React and Next.js framework.",
    date: "Oct 15, 2025",
    readTime: "5 min read",
    category: "Frontend"
  },
  {
    title: "Mastering Node.js Backend Development",
    excerpt: "Best practices for building scalable and secure backend services with Node.js and Express.",
    date: "Oct 10, 2025", 
    readTime: "8 min read",
    category: "Backend"
  },
  {
    title: "Full Stack Project: E-commerce Platform",
    excerpt: "Step-by-step guide to building a complete e-commerce application from scratch.",
    date: "Oct 5, 2025",
    readTime: "12 min read",
    category: "Full Stack"
  },
  {
    title: "Contributing to Open Source Projects",
    excerpt: "How to get started with open source contributions and build your developer profile.",
    date: "Sep 28, 2025",
    readTime: "6 min read",
    category: "Career"
  },
  {
    title: "DevOps for Developers: Docker and Deployment",
    excerpt: "Learn how to containerize applications and deploy them to cloud platforms.",
    date: "Sep 20, 2025",
    readTime: "10 min read", 
    category: "DevOps"
  },
  {
    title: "Career Guide: From Beginner to Senior Developer",
    excerpt: "Roadmap and tips for advancing your career in software development.",
    date: "Sep 15, 2025",
    readTime: "7 min read",
    category: "Career"
  }
];

const categories = ["All", "Frontend", "Backend", "Full Stack", "DevOps", "Career"];

export default function Blog() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-200">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Blog & Resources
          </h1>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-slate-600">
            Insights, tutorials, and resources on full stack development, career growth, and industry trends.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            {categories.map(category => (
              <button 
                key={category} 
                className="px-4 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-slate-500">{post.readTime}</span>
                  </div>
                  <h2 className="text-xl font-semibold mb-3 hover:text-primary transition-colors">
                    <Link href="#">{post.title}</Link>
                  </h2>
                  <p className="text-slate-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">{post.date}</span>
                    <Link href="#" className="text-primary font-medium hover:underline">
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Get the latest articles and resources delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded text-black focus:outline-none"
            />
            <button className="bg-white text-primary px-6 py-3 rounded font-medium hover:bg-gray-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
