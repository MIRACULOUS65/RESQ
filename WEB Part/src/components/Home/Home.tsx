import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Database, BrainCircuit, Siren, SatelliteDish, BarChartBig, AreaChart, Users, Truck, FileText, Twitter, Linkedin, Youtube } from 'lucide-react';
import AuthButtons from '../common/AuthButtons';

// Import Google Fonts for a classier UI
// We'll use this in our component styles

const Home: React.FC = () => {
  // State to manage if the mobile menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State to track if the page has been scrolled
  const [isScrolled, setIsScrolled] = useState(false);

  // State to control Solutions dropdown
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const solutionsMenuRef = useRef<HTMLDivElement>(null);

  // This useEffect hook handles clicks outside the solutions menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (solutionsMenuRef.current && !solutionsMenuRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // This useEffect hook handles scroll effects
  useEffect(() => {
    // Function to handle the navbar background change on scroll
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

    // Add scroll event listener when the component mounts
    window.addEventListener('scroll', handleScroll);
    
    // Initial check in case elements are already in view on load
    handleScroll();

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-white text-gray-900">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg backdrop-blur-md' : 'bg-white/90'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wider text-red-700">ResQ</h1>
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#how-it-works" className="text-gray-600 hover:text-red-600 transition-colors">How It Works</a>
            <a href="#features" className="text-gray-600 hover:text-red-600 transition-colors">Features</a>
            <a href="#mission" className="text-gray-600 hover:text-red-600 transition-colors">Our Mission</a>
            <Link to="/about" className="text-gray-600 hover:text-red-600 transition-colors">About</Link>
            <div 
              className="relative"
              ref={solutionsMenuRef}
            >
              <button 
                className="text-gray-600 hover:text-red-600 transition-colors flex items-center border-none bg-transparent font-medium"
                onClick={() => setIsSolutionsOpen(prev => !prev)}
                aria-expanded={isSolutionsOpen}
                aria-haspopup="true"
              >
                Solutions
              </button>
              <div className={`absolute ${isSolutionsOpen ? 'block' : 'hidden'} bg-white p-2 rounded-md shadow-lg mt-2 w-48 z-50`}
                role="menu"
                aria-label="Solutions submenu"
              >
                <Link to="/rtm" className="block px-4 py-2 text-gray-600 hover:text-red-600 rounded transition-colors">Real-Time Monitoring</Link>
                <Link to="/prediction" className="block px-4 py-2 text-gray-600 hover:text-red-600 rounded transition-colors">Predictive Modeling</Link>
                <Link to="/team" className="block px-4 py-2 text-gray-600 hover:text-red-600 rounded transition-colors">Team Coordination</Link>
              </div>
            </div>
            <a href="http://127.0.0.1:5000" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-red-600 transition-colors">Disaster Classification</a>
            <AuthButtons />
          </nav>
          <button className="md:hidden text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {/* Mobile Menu */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-white shadow-lg border-t border-gray-50`}>
          <a href="#how-it-works" className="block py-3 px-6 text-gray-600 hover:text-red-600 transition-colors">How It Works</a>
          <a href="#features" className="block py-3 px-6 text-gray-600 hover:text-red-600 transition-colors">Features</a>
          <a href="#mission" className="block py-3 px-6 text-gray-600 hover:text-red-600 transition-colors">Our Mission</a>
          <Link to="/about" className="block py-3 px-6 text-gray-600 hover:text-red-600 transition-colors">About</Link>
          <a href="http://127.0.0.1:5000" target="_blank" rel="noopener noreferrer" className="block py-3 px-6 text-gray-600 hover:text-red-600 transition-colors">Disaster Classification</a>
          <div>
            <button 
              onClick={() => setIsSolutionsOpen(prev => !prev)}
              className="w-full text-left py-3 px-6 text-gray-600 hover:text-red-600 transition-colors border-none bg-transparent font-medium"
            >
              Solutions
            </button>
            <div className={`${isSolutionsOpen ? 'block' : 'hidden'} bg-white`}>
              <Link to="/rtm" className="block py-2 px-6 pl-10 text-gray-600 hover:text-red-600 transition-colors">Real-Time Monitoring</Link>
              <Link to="/prediction" className="block py-2 px-6 pl-10 text-gray-600 hover:text-red-600 transition-colors">Predictive Modeling</Link>
              <Link to="/team" className="block py-2 px-6 pl-10 text-gray-600 hover:text-red-600 transition-colors">Team Coordination</Link>
            </div>
          </div>
          <a href="#" className="block py-4 px-6 text-center bg-white text-gray-600 border-t border-b border-gray-50 hover:text-red-600 transition-colors">Request Demo</a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-white text-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-white to-gray-50">
          <div className="absolute inset-0 bg-white/50"></div>
        </div>
        <div className="relative z-20 text-center px-4 py-32">
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 tracking-tight text-gray-800">
            AI-Powered Disaster Insight
          </h2>
          <p className="text-lg md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            Leveraging predictive AI to analyze disaster severity in real-time, enabling faster, more effective response when it matters most.
          </p>
          <a href="#how-it-works" className="bg-white text-gray-700 border border-gray-100 hover:border-red-600 hover:text-red-600 font-medium py-4 px-8 rounded-lg text-lg inline-block hover:shadow-lg transition-all duration-300">
            Discover How
          </a>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-3 reveal text-gray-900">From Data to Decision in Minutes</h3>
          <p className="text-gray-600 mb-16 text-lg reveal">Our three-step process transforms complex data into life-saving action.</p>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="reveal">
              <div className="bg-white backdrop-blur-md border border-gray-200 rounded-2xl p-8 flex flex-col items-center h-full shadow-sm hover:shadow-md transition-all duration-300">
                <div className="bg-gray-100 p-4 rounded-full mb-6">
                  <Database className="w-12 h-12 text-gray-700" />
                </div>
                <h4 className="text-2xl font-bold mb-3 text-gray-900">1. Ingest Data</h4>
                <p className="text-gray-700">We aggregate vast datasets from satellites, weather stations, social media, and on-the-ground sensors.</p>
              </div>
            </div>
            <div className="reveal">
              <div className="bg-white backdrop-blur-md border border-gray-200 rounded-2xl p-8 flex flex-col items-center h-full shadow-sm hover:shadow-md transition-all duration-300">
                <div className="bg-gray-100 p-4 rounded-full mb-6">
                  <BrainCircuit className="w-12 h-12 text-gray-700" />
                </div>
                <h4 className="text-2xl font-bold mb-3 text-gray-900">2. AI Analysis</h4>
                <p className="text-gray-700">Our models classify disaster severity, predict its path, and identify the most vulnerable areas.</p>
              </div>
            </div>
            <div className="reveal">
              <div className="bg-white backdrop-blur-md border border-gray-200 rounded-2xl p-8 flex flex-col items-center h-full shadow-sm hover:shadow-md transition-all duration-300">
                <div className="bg-gray-100 p-4 rounded-full mb-6">
                  <Siren className="w-12 h-12 text-gray-700" />
                </div>
                <h4 className="text-2xl font-bold mb-3 text-gray-900">3. Actionable Insights</h4>
                <p className="text-gray-700">Receive clear recommendations on an interactive dashboard to guide resource allocation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-3 reveal text-gray-900">Platform Capabilities</h3>
            <p className="text-gray-600 text-lg reveal">Everything you need for intelligent disaster management.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-red-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 reveal">
              <SatelliteDish className="w-10 h-10 text-gray-700 mb-4" />
              <h4 className="text-xl font-bold mb-2 text-gray-900">Real-Time Monitoring</h4>
              <p className="text-gray-600">Live dashboards provide a continuous overview of evolving situations.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-red-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 reveal">
              <BarChartBig className="w-10 h-10 text-gray-700 mb-4" />
              <h4 className="text-xl font-bold mb-2 text-gray-900">Severity Analysis</h4>
              <p className="text-gray-600">Instantly classify disaster levels (e.g., Category 1-5) using AI.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-red-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 reveal">
              <AreaChart className="w-10 h-10 text-gray-700 mb-4" />
              <h4 className="text-xl font-bold mb-2 text-gray-900">Predictive Modeling</h4>
              <p className="text-gray-600">Forecast potential impact zones and resource needs before they peak.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-red-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 reveal">
              <Users className="w-10 h-10 text-gray-700 mb-4" />
              <h4 className="text-xl font-bold mb-2 text-gray-900">Team Coordination Hub</h4>
              <p className="text-gray-600">A centralized platform for communication and task assignment.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-red-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 reveal">
              <Truck className="w-10 h-10 text-gray-700 mb-4" />
              <h4 className="text-xl font-bold mb-2 text-gray-900">Smart Resource Allocation</h4>
              <p className="text-gray-600">AI-driven suggestions for deploying assets and personnel effectively.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-red-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 reveal">
              <FileText className="w-10 h-10 text-gray-700 mb-4" />
              <h4 className="text-xl font-bold mb-2 text-gray-900">Automated Reporting</h4>
              <p className="text-gray-600">Generate detailed post-event reports to improve future strategies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 reveal">
              <img src="https://placehold.co/600x400/FF0000/FFFFFF?text=Rescue+Team" alt="Rescue team"
                className="rounded-2xl shadow-2xl" />
            </div>
            <div className="md:w-1/2 text-center md:text-left reveal">
              <h3 className="text-4xl font-bold mb-4 text-gray-900">Our Mission: A Safer Tomorrow</h3>
              <p className="text-gray-700 text-lg mb-6">
                We believe technology holds the key to mitigating the devastating impact of disasters. Our
                mission is to empower governments, NGOs, and first responders with the tools they need to
                protect communities and save lives. Aegis is our commitment to building a more resilient world.
              </p>
              <a href="#"
                className="border-2 border-gray-300 text-gray-700 font-bold py-3 px-6 rounded-lg hover:border-red-200 hover:text-red-700 transition-all">Join
                Our Mission</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-gray-800 py-12 border-t border-gray-100">
        <div className="container mx-auto px-6 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-center md:text-left">
            <div>
              <h4 className="text-2xl font-bold tracking-wider mb-4 font-heading text-gray-900">AEGIS</h4>
              <p className="text-gray-600">AI-powered predictive insights for proactive disaster management and response.</p>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-4 tracking-wide">Quick Links</h5>
              <ul className="space-y-2">
                <li><a href="#how-it-works" className="text-gray-600 hover:text-red-700">How It Works</a></li>
                <li><a href="#features" className="text-gray-600 hover:text-red-700">Features</a></li>
                <li><a href="#mission" className="text-gray-600 hover:text-red-700">Our Mission</a></li>
                <li><a href="#" className="text-gray-600 hover:text-red-700">Request a Demo</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-4 tracking-wide">Legal</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-red-700">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-600 hover:text-red-700">Terms of Service</a></li>
                <li><a href="#" className="text-gray-600 hover:text-red-700">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-gray-900 mb-4 tracking-wide">Connect With Us</h5>
              <div className="flex space-x-4 justify-center md:justify-start">
                <a href="#" className="text-gray-600 hover:text-red-700"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="text-gray-600 hover:text-red-700"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-gray-600 hover:text-red-700"><Youtube className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 text-center text-gray-600">
            <p>&copy; {new Date().getFullYear()} Aegis. All Rights Reserved. Building a Resilient Future.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;