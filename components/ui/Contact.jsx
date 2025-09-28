"use client";
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, MessageCircle, Calendar, User, Clock, ExternalLink } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showScheduler, setShowScheduler] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 3 seconds
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email me directly',
      description: 'Get a response within 24 hours',
      value: 'chmahesh.dev@gmail.com',
      href: 'mailto:chmahesh.dev@gmail.com',
      primary: true
    },
    {
      icon: MessageCircle,
      title: "Let's chat",
      description: 'Quick questions and discussions',
      value: 'WhatsApp / Telegram',
      href: 'https://wa.me/+919908835692',
      primary: false
    },
    {
      icon: Calendar,
      title: 'Schedule a call',
      description: '30-minute free consultation',
      value: 'Book a meeting',
      href: '#',
      primary: false,
      onClick: () => setShowScheduler(!showScheduler)
    }
  ];

  return (
    <section className="section bg-blue-50" id="contact">
      <div className="container-modern">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-display-xl text-blue-900 mb-6">
              Let's work together
            </h2>
            <p className="text-body-lg max-w-2xl mx-auto text-gray-600">
              Ready to start your development journey or have a project in mind? 
              I'm here to help you grow and build something amazing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column - Contact Methods & Info */}
            <div className="space-y-8">
              {/* Contact Methods */}
              <div className="grid gap-6">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className={`card group cursor-pointer hover:shadow-lg transition-all duration-300 ${method.primary ? 'ring-2 ring-blue-200 bg-blue-50' : ''}`}
                    onClick={() => {
                      if (method.onClick) {
                        method.onClick();
                      } else if (method.href !== '#') {
                        window.open(method.href, '_blank');
                      }
                    }}
                  >
                    <div className="card-body">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${method.primary ? 'bg-blue-100' : 'bg-blue-50'} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          <method.icon className={`w-6 h-6 ${method.primary ? 'text-blue-600' : 'text-blue-500'}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-blue-900 mb-1">
                            {method.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-1">
                            {method.description}
                          </p>
                          <p className={`font-medium text-sm ${method.primary ? 'text-blue-700' : 'text-blue-600'}`}>
                            {method.value}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Info */}
              <div className="card">
                <div className="card-body">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Quick Info</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-600">Response time: 24-48 hours</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-600">Based in India (IST timezone)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-gray-600">Available for new projects</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form or Scheduler */}
            <div>
              {!showScheduler ? (
                /* Contact Form */
                <div className="card">
                  <div className="card-body space-y-6">
                    <div className="text-center mb-6">
                      <h3 className="text-display-sm text-blue-900 mb-2">
                        Send me a message
                      </h3>
                      <p className="text-body text-gray-600">
                        Fill out the form below and I'll get back to you as soon as possible.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-blue-800 mb-2">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-400" />
                            <input
                              id="name"
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 bg-white border border-blue-200 rounded-xl text-blue-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="Your full name"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-blue-800 mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-400" />
                            <input
                              id="email"
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full pl-10 pr-4 py-3 bg-white border border-blue-200 rounded-xl text-blue-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                              placeholder="your.email@example.com"
                              required
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-blue-800 mb-2">
                          Subject *
                        </label>
                        <input
                          id="subject"
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-blue-200 rounded-xl text-blue-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="What's this about?"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-blue-800 mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={6}
                          className="w-full px-4 py-3 bg-white border border-blue-200 rounded-xl text-blue-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                          placeholder="Tell me about your project, learning goals, or how I can help you..."
                          required
                        />
                      </div>
                      
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full btn-lg group disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>

                    {/* Success Message */}
                    {isSubmitted && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-xl animate-fade-in">
                        <div className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                          <span className="text-green-800 font-medium">
                            Message sent successfully! I'll get back to you within 24 hours.
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Cal.com Scheduler */
                <div className="card">
                  <div className="card-body">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-display-sm text-blue-900 mb-2">
                          Schedule a Call
                        </h3>
                        <p className="text-body text-gray-600">
                          Book a 30-minute consultation to discuss your project.
                        </p>
                      </div>
                      <button
                        onClick={() => setShowScheduler(false)}
                        className="text-blue-500 hover:text-blue-700 font-medium text-sm"
                      >
                        Back to form
                      </button>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4 mb-4">
                      <div className="w-full h-96 border border-blue-200 rounded-lg overflow-hidden bg-white">
                        <iframe
                          src="https://cal.com/techwithmahe/30min"
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          title="Schedule a meeting"
                          className="rounded-lg"
                        />
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-2">
                        Having trouble with the embed?
                      </p>
                      <a 
                        href="https://cal.com/techwithmahe/30min" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        Open in new tab
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                      <h4 className="font-semibold text-gray-900 mb-2">What to expect:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• 30-minute consultation call</li>
                        <li>• Discussion about your project requirements</li>
                        <li>• Free technical advice and recommendations</li>
                        <li>• Next steps and timeline planning</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
