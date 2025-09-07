import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, AlertTriangle, Thermometer, Wind, Droplets, Waves, Clock } from 'lucide-react';
import AuthButtons from '../common/AuthButtons';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { apiService, type DisasterAlert } from '../../services/api';

const RTM: React.FC = () => {
  // State for mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State for scrolled header
  const [isScrolled, setIsScrolled] = useState(false);
  // State for active alert
  const [activeAlert, setActiveAlert] = useState<number | null>(null);
  // State for map instance
  const [map, setMap] = useState<L.Map | null>(null);
  // State for alerts
  const [alerts, setAlerts] = useState<DisasterAlert[]>([]);
  // State for loading
  const [isLoading, setIsLoading] = useState(true);

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Fetch alerts data
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setIsLoading(true);
        const alertsData = await apiService.getDisasterAlerts();
        setAlerts(alertsData);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching alerts:', error);
        setIsLoading(false);
      }
    };
    
    fetchAlerts();
  }, []);

  // Initialize map
  useEffect(() => {
    if (!map && alerts.length > 0) {
      // Create map instance
      const mapInstance = L.map('map').setView([20.5937, 78.9629], 5);
      
      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstance);

      // Map disaster types to coordinates (in a real app, these would come from the API)
      const disasterCoordinates = {
        'Mumbai Floods': { lat: 19.0760, lng: 72.8777 },
        'Delhi Heatwave': { lat: 28.7041, lng: 77.1025 },
        'Chennai Cyclone': { lat: 13.0827, lng: 80.2707 }
      };

      // Add disaster markers from API data
      alerts.forEach(alert => {
        // Get coordinates based on title or use default
        const coords = disasterCoordinates[alert.title as keyof typeof disasterCoordinates] || { lat: 20.5937, lng: 78.9629 };
        const markerColor = alert.level === 'severe' ? 'red' : 'orange';

        const marker = L.circleMarker([coords.lat, coords.lng], {
          radius: 10,
          fillColor: markerColor,
          color: '#fff',
          weight: 1,
          opacity: 1,
          fillOpacity: 0.8
        }).addTo(mapInstance);

        // Add popup
        marker.bindPopup(`
          <div class="popup-content">
            <h3 class="font-bold">${alert.title}</h3>
            <p>Type: ${alert.type}</p>
            <p>Severity: ${alert.level}</p>
            <button class="bg-cyan-500 text-white px-2 py-1 rounded text-sm mt-2">View Details</button>
          </div>
        `);
      });

      // Save map instance to state
      setMap(mapInstance);
    }

    // Cleanup function
    return () => {
      if (map) {
        map.remove();
      }
    };
  }, [map, alerts]);

  // Add icons to metrics
  const alertsWithIcons = alerts.map(alert => ({
    ...alert,
    metrics: alert.metrics.map(metric => ({
      ...metric,
      icon: getMetricIcon(metric.name)
    }))
  }));

  // Helper function to get icon based on metric name
  function getMetricIcon(name: string) {
    switch (name.toLowerCase()) {
      case 'rainfall':
        return <Droplets className="w-4 h-4" />;
      case 'wind speed':
        return <Wind className="w-4 h-4" />;
      case 'water level':
        return <Waves className="w-4 h-4" />;
      case 'temperature':
        return <Thermometer className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  }

  // Function to render alert level badge
  const renderAlertBadge = (level: string) => {
    if (level === 'severe') {
      return <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">Severe</span>;
    } else if (level === 'warning') {
      return <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">Warning</span>;
    } else {
      return <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">Advisory</span>;
    }
  };
  
  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
        <span className="ml-3 text-lg">Loading disaster data...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 shadow-lg backdrop-blur-md' : ''}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-wider font-heading text-white">AEGIS</h1>
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="hover:text-cyan-300 transition-colors">Home</Link>
            <Link to="/rtm" className="text-cyan-400 border-b-2 border-cyan-400 pb-1">Real-Time Monitoring</Link>
            <Link to="/prediction" className="hover:text-cyan-300 transition-colors">Predictive Modeling</Link>
            <Link to="/team" className="hover:text-cyan-300 transition-colors">Team Coordination</Link>
            <Link to="/about" className="hover:text-cyan-300 transition-colors">About</Link>
            <AuthButtons />
          </nav>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {/* Mobile Menu */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-slate-800 bg-opacity-95`}>
          <Link to="/" className="block py-3 px-6 hover:bg-slate-700">Home</Link>
          <Link to="/rtm" className="block py-3 px-6 bg-slate-700 text-cyan-400">Real-Time Monitoring</Link>
          <Link to="/prediction" className="block py-3 px-6 hover:bg-slate-700">Predictive Modeling</Link>
          <Link to="/team" className="block py-3 px-6 hover:bg-slate-700">Team Coordination</Link>
          <Link to="/about" className="block py-3 px-6 hover:bg-slate-700">About</Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Page Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white">Real-Time Disaster Monitoring</h2>
            <p className="text-gray-400">Live tracking and alerts for ongoing disaster events</p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Alerts */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-slate-800 rounded-xl p-4 shadow-lg">
                <div className="flex items-center mb-4">
                  <AlertTriangle className="text-red-500 mr-2" />
                  <h3 className="text-xl font-bold text-white">Active Alerts</h3>
                </div>
                <div className="space-y-4">
                  {alertsWithIcons.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`border border-slate-700 rounded-lg p-4 cursor-pointer transition-all hover:border-cyan-500 ${activeAlert === alert.id ? 'border-cyan-500 bg-slate-700/50' : ''}`}
                      onClick={() => setActiveAlert(alert.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-white">{alert.title}</h4>
                        {renderAlertBadge(alert.level)}
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{alert.time}</p>
                      <p className="text-sm text-gray-300 mb-3">{alert.description}</p>
                      <div className="grid grid-cols-3 gap-2">
                        {alert.metrics.map((metric, index) => (
                          <div key={index} className="bg-slate-700 rounded p-2 text-center">
                            <div className="flex justify-center mb-1">{metric.icon}</div>
                            <div className="text-xs text-gray-400">{metric.name}</div>
                            <div className="text-sm font-semibold">{metric.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Map */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800 rounded-xl p-4 shadow-lg h-[600px] flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">Disaster Map</h3>
                  <div className="flex space-x-2">
                    <div className="flex items-center">
                      <span className="inline-block w-3 h-3 rounded-full bg-red-500 mr-1"></span>
                      <span className="text-xs text-gray-400">Severe</span>
                    </div>
                    <div className="flex items-center">
                      <span className="inline-block w-3 h-3 rounded-full bg-orange-500 mr-1"></span>
                      <span className="text-xs text-gray-400">Warning</span>
                    </div>
                    <div className="flex items-center">
                      <span className="inline-block w-3 h-3 rounded-full bg-yellow-500 mr-1"></span>
                      <span className="text-xs text-gray-400">Advisory</span>
                    </div>
                  </div>
                </div>
                <div id="map" className="flex-1 rounded-lg overflow-hidden z-0"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/30 border-t border-slate-800">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Aegis. All Rights Reserved. Building a Resilient Future.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RTM;