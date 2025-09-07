import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Award, BookOpen, Globe, Twitter, Linkedin, Youtube } from 'lucide-react';
import AuthButtons from '../common/AuthButtons';

const About: React.FC = () => {
  // State for mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State for scrolled header
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Reveal on scroll logic
      const reveals = document.querySelectorAll('.reveal');
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add('active');
        } else {
          reveals[i].classList.remove('active');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Team members data
  const teamMembers = [
    {
      name: 'Dr. Aisha Patel',
      role: 'Chief Data Scientist',
      bio: 'Ph.D. in Machine Learning with 10+ years experience in disaster prediction models.',
      image: 'https://placehold.co/300x300/1E293B/FFFFFF?text=AP'
    },
    {
      name: 'Raj Sharma',
      role: 'Emergency Response Expert',
      bio: 'Former disaster management official with 15 years of field experience.',
      image: 'https://placehold.co/300x300/1E293B/FFFFFF?text=RS'
    },
    {
      name: 'Maya Krishnan',
      role: 'Software Architect',
      bio: 'Led development of critical infrastructure systems for government agencies.',
      image: 'https://placehold.co/300x300/1E293B/FFFFFF?text=MK'
    },
    {
      name: 'David Chen',
      role: 'GIS Specialist',
      bio: 'Expert in geospatial analysis and satellite imagery interpretation.',
      image: 'https://placehold.co/300x300/1E293B/FFFFFF?text=DC'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 shadow-lg backdrop-blur-md' : ''}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wider font-heading text-white">AEGIS</h1>
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="hover:text-cyan-300 transition-colors">Home</Link>
            <Link to="/rtm" className="hover:text-cyan-300 transition-colors">Real-Time Monitoring</Link>
            <Link to="/prediction" className="hover:text-cyan-300 transition-colors">Predictive Modeling</Link>
            <Link to="/team" className="hover:text-cyan-300 transition-colors">Team Coordination</Link>
            <Link to="/about" className="text-cyan-400 border-b-2 border-cyan-400 pb-1">About</Link>
            <AuthButtons />
          </nav>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {/* Mobile Menu */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-slate-800 bg-opacity-95`}>
          <Link to="/" className="block py-3 px-6 hover:bg-slate-700">Home</Link>
          <Link to="/rtm" className="block py-3 px-6 hover:bg-slate-700">Real-Time Monitoring</Link>
          <Link to="/prediction" className="block py-3 px-6 hover:bg-slate-700">Predictive Modeling</Link>
          <Link to="/team" className="block py-3 px-6 hover:bg-slate-700">Team Coordination</Link>
          <Link to="/about" className="block py-3 px-6 bg-slate-700 text-cyan-400">About</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6 text-white">About Aegis</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're a team of data scientists, emergency response experts, and software engineers
            dedicated to revolutionizing disaster management through AI-powered insights.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 reveal">
              <img src="https://placehold.co/600x400/1E293B/FFFFFF?text=Our+Story" alt="Team working together"
                className="rounded-2xl shadow-2xl" />
            </div>
            <div className="md:w-1/2 reveal">
              <h3 className="text-3xl font-bold mb-6 text-white">Our Story</h3>
              <p className="text-gray-300 mb-4">
                Aegis was born from a simple yet powerful idea: what if we could harness the predictive power of AI to
                save lives during disasters? Founded in 2020 by a group of technologists who had witnessed the
                devastating impact of floods in Mumbai, we set out to build a platform that could transform how
                emergency response teams operate.
              </p>
              <p className="text-gray-300 mb-4">
                Our team combines expertise in machine learning, emergency management, and software development to
                create a solution that doesn't just monitor disasters—it anticipates them, helping responders stay
                ahead of evolving situations.
              </p>
              <p className="text-gray-300">
                Today, Aegis works with government agencies, NGOs, and first responders across India to build more
                resilient communities through technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12 text-white reveal">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-md border border-cyan-500/15 rounded-2xl p-8 flex flex-col items-center reveal">
              <div className="bg-cyan-500/10 p-4 rounded-full mb-6">
                <Award className="w-12 h-12 text-cyan-400" />
              </div>
              <h4 className="text-2xl font-bold mb-3 text-white">Excellence</h4>
              <p className="text-gray-300">
                We're committed to technical excellence in everything we build, because lives depend on our solutions
                working flawlessly under pressure.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-md border border-cyan-500/15 rounded-2xl p-8 flex flex-col items-center reveal">
              <div className="bg-cyan-500/10 p-4 rounded-full mb-6">
                <BookOpen className="w-12 h-12 text-cyan-400" />
              </div>
              <h4 className="text-2xl font-bold mb-3 text-white">Transparency</h4>
              <p className="text-gray-300">
                We believe in open communication about how our technology works, its capabilities, and its limitations.
                Trust is built on honesty.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-md border border-cyan-500/15 rounded-2xl p-8 flex flex-col items-center reveal">
              <div className="bg-cyan-500/10 p-4 rounded-full mb-6">
                <Globe className="w-12 h-12 text-cyan-400" />
              </div>
              <h4 className="text-2xl font-bold mb-3 text-white">Impact</h4>
              <p className="text-gray-300">
                Every feature we develop is measured by a single standard: will this help save more lives and reduce
                suffering during disasters?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-3 text-white reveal">Meet Our Team</h3>
          <p className="text-gray-400 mb-12 reveal">The experts behind Aegis</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="reveal">
                <div className="bg-slate-900 rounded-xl overflow-hidden hover:shadow-lg transition-all">
                  <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-white mb-1">{member.name}</h4>
                    <p className="text-cyan-400 mb-3">{member.role}</p>
                    <p className="text-gray-400 text-sm">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-3 text-white reveal">Our Partners</h3>
          <p className="text-gray-400 mb-12 reveal">Organizations we work with to create impact</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 reveal">
            <div className="bg-slate-800 p-8 rounded-xl flex items-center justify-center">
              <img src="https://placehold.co/200x80/1E293B/FFFFFF?text=Partner+1" alt="Partner 1" />
            </div>
            <div className="bg-slate-800 p-8 rounded-xl flex items-center justify-center">
              <img src="https://placehold.co/200x80/1E293B/FFFFFF?text=Partner+2" alt="Partner 2" />
            </div>
            <div className="bg-slate-800 p-8 rounded-xl flex items-center justify-center">
              <img src="https://placehold.co/200x80/1E293B/FFFFFF?text=Partner+3" alt="Partner 3" />
            </div>
            <div className="bg-slate-800 p-8 rounded-xl flex items-center justify-center">
              <img src="https://placehold.co/200x80/1E293B/FFFFFF?text=Partner+4" alt="Partner 4" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-3 text-white reveal">Get In Touch</h3>
          <p className="text-gray-400 mb-12 reveal">Interested in learning more about Aegis?</p>
          <div className="max-w-2xl mx-auto bg-slate-900 rounded-xl p-8 reveal">
            <form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-left text-sm font-medium text-gray-400 mb-2">Name</label>
                  <input type="text" id="name" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-left text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input type="email" id="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="subject" className="block text-left text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input type="text" id="subject" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-left text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"></textarea>
              </div>
              <button type="submit" className="bg-gradient-to-r from-cyan-500 to-teal-400 text-white font-bold py-3 px-8 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 border-t border-slate-800">
        <div className="container mx-auto px-6 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-center md:text-left">
            <div>
              <h4 className="text-2xl font-bold tracking-wider mb-4 text-white">AEGIS</h4>
              <p className="text-gray-400">AI-powered predictive insights for proactive disaster management and response.</p>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4 tracking-wide">Quick Links</h5>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-cyan-300">Home</Link></li>
                <li><Link to="/rtm" className="text-gray-400 hover:text-cyan-300">Real-Time Monitoring</Link></li>
                <li><Link to="/prediction" className="text-gray-400 hover:text-cyan-300">Predictive Modeling</Link></li>
                <li><Link to="/team" className="text-gray-400 hover:text-cyan-300">Team Coordination</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4 tracking-wide">Legal</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-cyan-300">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-300">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-cyan-300">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white mb-4 tracking-wide">Connect With Us</h5>
              <div className="flex space-x-4 justify-center md:justify-start">
                <a href="#" className="text-gray-400 hover:text-cyan-300"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-300"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-300"><Youtube className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Aegis. All Rights Reserved. Building a Resilient Future.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;