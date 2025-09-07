import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Calendar, ArrowRight, ChevronDown, ChevronUp, BarChart3 } from 'lucide-react';
import AuthButtons from '../common/AuthButtons';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { apiService, type DisasterPrediction } from '../../services/api';

const Prediction: React.FC = () => {
  // State for mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State for scrolled header
  const [isScrolled, setIsScrolled] = useState(false);
  // State for timeline value
  const [timelineValue, setTimelineValue] = useState(0);
  // State for map instance
  const [map, setMap] = useState<L.Map | null>(null);
  // State for expanded sections
  const [expandedSections, setExpandedSections] = useState({
    projections: true,
    resources: true
  });
  // State for predictions
  const [predictions, setPredictions] = useState<DisasterPrediction[]>([]);
  // State for loading
  const [isLoading, setIsLoading] = useState(true);
  // State for current prediction
  const [currentPrediction, setCurrentPrediction] = useState<DisasterPrediction | null>(null);

  // Fetch predictions data
  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        setIsLoading(true);
        const predictionsData = await apiService.getDisasterPredictions();
        setPredictions(predictionsData);
        if (predictionsData.length > 0) {
          setCurrentPrediction(predictionsData[0]);
        }
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching predictions:', error);
        setIsLoading(false);
      }
    };
    
    fetchPredictions();
  }, []);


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

  // Initialize map
  useEffect(() => {
    if (!map) {
      // Create map instance
      const mapInstance = L.map('prediction-map').setView([19.0760, 72.8777], 11);
      
      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstance);

      // Add initial flood area (day 1)
      L.circle([19.0760, 72.8777], {
        color: 'blue',
        fillColor: '#30cfd0',
        fillOpacity: 0.5,
        radius: 3000
      }).addTo(mapInstance);

      // Save map instance to state
      setMap(mapInstance);
    }

    // Cleanup function
    return () => {
      if (map) {
        map.remove();
      }
    };
  }, [map]);

  // Update map based on timeline
  useEffect(() => {
    if (map) {
      // Clear existing layers
      map.eachLayer((layer) => {
        if (layer instanceof L.Circle) {
          map.removeLayer(layer);
        }
      });

      // Add tile layer back if it was removed
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // Add flood area based on timeline
      let radius = 3000; // Default radius for day 1
      if (timelineValue === 1) {
        radius = 4500; // Day 3
      } else if (timelineValue === 2) {
        radius = 2500; // Day 7
      }

      L.circle([19.0760, 72.8777], {
        color: 'blue',
        fillColor: '#30cfd0',
        fillOpacity: 0.5,
        radius: radius
      }).addTo(map);
    }
  }, [timelineValue, map]);

  // Function to render confidence indicator
  const renderConfidence = (confidence: number) => {
    let color = '';
    if (confidence >= 80) {
      color = 'bg-green-500';
    } else if (confidence >= 70) {
      color = 'bg-yellow-500';
    } else {
      color = 'bg-orange-500';
    }

    return (
      <div className="flex items-center">
        <div className="w-full bg-gray-700 rounded-full h-2 mr-2">
          <div className={`${color} h-2 rounded-full`} style={{ width: `${confidence}%` }}></div>
        </div>
        <span className="text-xs">{confidence}%</span>
      </div>
    );
  };

  // Function to toggle section expansion
  const toggleSection = (section: 'projections' | 'resources') => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Update current prediction based on timeline value
  useEffect(() => {
    if (predictions.length > 0) {
      setCurrentPrediction(predictions[timelineValue]);
    }
  }, [timelineValue, predictions]);
  
  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
        <span className="ml-3 text-lg">Loading prediction data...</span>
      </div>
    );
  }
  
  // No data state
  if (predictions.length === 0 || !currentPrediction) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-xl font-semibold mb-2">No prediction data available</div>
        <p className="text-gray-600">Please try again later or contact support.</p>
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
            <Link to="/rtm" className="hover:text-cyan-300 transition-colors">Real-Time Monitoring</Link>
            <Link to="/prediction" className="text-cyan-400 border-b-2 border-cyan-400 pb-1">Predictive Modeling</Link>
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
          <Link to="/rtm" className="block py-3 px-6 hover:bg-slate-700">Real-Time Monitoring</Link>
          <Link to="/prediction" className="block py-3 px-6 bg-slate-700 text-cyan-400">Predictive Modeling</Link>
          <Link to="/team" className="block py-3 px-6 hover:bg-slate-700">Team Coordination</Link>
          <Link to="/about" className="block py-3 px-6 hover:bg-slate-700">About</Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Page Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white">Predictive Disaster Modeling</h2>
            <p className="text-gray-400">AI-powered forecasts for Mumbai floods over the next 7 days</p>
          </div>

          {/* Timeline Slider */}
          <div className="mb-8 bg-slate-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center mb-4">
              <Calendar className="text-cyan-400 mr-2" />
              <h3 className="text-xl font-bold text-white">Forecast Timeline</h3>
            </div>
            <div className="mb-2">
              <input 
                type="range" 
                min="0" 
                max={predictions.length - 1} 
                value={timelineValue} 
                onChange={(e) => setTimelineValue(parseInt(e.target.value))} 
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-slider"
              />
            </div>
            <div className="flex justify-between text-sm text-gray-400">
              {predictions.map((prediction, index) => (
                <span key={index}>Day {prediction.day}</span>
              ))}
            </div>
            <div className="mt-4 text-center">
              <span className="text-lg font-semibold text-white">Forecast for Day {currentPrediction.day}</span>
            </div>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Controls and Data */}
            <div className="lg:col-span-1 space-y-6">
              {/* Projections Section */}
              <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                <div 
                  className="p-4 flex justify-between items-center cursor-pointer hover:bg-slate-700/50"
                  onClick={() => toggleSection('projections')}
                >
                  <div className="flex items-center">
                    <BarChart3 className="text-cyan-400 mr-2" />
                    <h3 className="text-xl font-bold text-white">Impact Projections</h3>
                  </div>
                  {expandedSections.projections ? 
                    <ChevronUp className="text-gray-400" /> : 
                    <ChevronDown className="text-gray-400" />
                  }
                </div>
                {expandedSections.projections && (
                  <div className="p-4 pt-0">
                    <div className="space-y-4">
                      {currentPrediction.projections.map((projection) => (
                        <div key={projection.id} className="border border-slate-700 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-white">{projection.title}</h4>
                            <div className="text-right">
                              <div className="text-lg font-semibold">{projection.value}</div>
                              <div className={`text-xs ${projection.change.startsWith('+') ? 'text-red-400' : projection.change.startsWith('-') ? 'text-green-400' : 'text-gray-400'}`}>
                                {projection.change}
                              </div>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="text-xs text-gray-400 mb-1">Confidence</div>
                            {renderConfidence(projection.confidence)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Resources Section */}
              <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden">
                <div 
                  className="p-4 flex justify-between items-center cursor-pointer hover:bg-slate-700/50"
                  onClick={() => toggleSection('resources')}
                >
                  <div className="flex items-center">
                    <ArrowRight className="text-cyan-400 mr-2" />
                    <h3 className="text-xl font-bold text-white">Resource Recommendations</h3>
                  </div>
                  {expandedSections.resources ? 
                    <ChevronUp className="text-gray-400" /> : 
                    <ChevronDown className="text-gray-400" />
                  }
                </div>
                {expandedSections.resources && (
                  <div className="p-4 pt-0">
                    <div className="space-y-4">
                      {currentPrediction.resources.map((resource) => (
                        <div key={resource.id} className="border border-slate-700 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-white">{resource.title}</h4>
                            <div className="text-right">
                              <div className="text-lg font-semibold">{resource.value}</div>
                            </div>
                          </div>
                          <div className="mt-2 flex items-center">
                            <span className="text-xs text-gray-400 mr-2">Recommendation:</span>
                            <span className="text-sm text-cyan-400 font-semibold">{resource.recommendation}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Map */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800 rounded-xl p-4 shadow-lg h-[600px] flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-white">Predicted Flood Extent</h3>
                  <div className="text-sm text-gray-400">
                    <span className="inline-block w-3 h-3 rounded-full bg-cyan-400/50 mr-1"></span>
                    Projected flood area
                  </div>
                </div>
                <div id="prediction-map" className="flex-1 rounded-lg overflow-hidden z-0"></div>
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

export default Prediction;