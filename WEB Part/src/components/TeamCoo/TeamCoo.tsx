import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Users, MessageSquare, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import AuthButtons from '../common/AuthButtons';
import { apiService, type Team, type Task, type Communication } from '../../services/api';

const TeamCoo: React.FC = () => {
  // State for mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // State for scrolled header
  const [isScrolled, setIsScrolled] = useState(false);
  // State for active tab
  const [activeTab, setActiveTab] = useState('teams');
  // State for teams data
  const [teams, setTeams] = useState<Team[]>([]);
  // State for tasks data
  const [tasks, setTasks] = useState<Task[]>([]);
  // State for communications data
  const [communications, setCommunications] = useState<Communication[]>([]);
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

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [teamsData, tasksData, communicationsData] = await Promise.all([
          apiService.getTeams(),
          apiService.getTasks(),
          apiService.getCommunications()
        ]);
        
        setTeams(teamsData);
        setTasks(tasksData);
        setCommunications(communicationsData);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, []);


  // Function to render priority badge for tasks



  // Function to render status badge for teams
  const renderTeamStatus = (status: string) => {
    if (status === 'active') {
      return <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">Active</span>;
    } else if (status === 'standby') {
      return <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">Standby</span>;
    } else {
      return <span className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full">Inactive</span>;
    }
  };
  
  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
        <span className="ml-3 text-lg">Loading coordination data...</span>
      </div>
    );
  }

  // Function to render priority badge for tasks
  const renderTaskPriority = (priority: string) => {
    if (priority === 'high') {
      return <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">High</span>;
    } else if (priority === 'medium') {
      return <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">Medium</span>;
    } else {
      return <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">Low</span>;
    }
  };

  // Function to render status badge for tasks
  const renderTaskStatus = (status: string) => {
    if (status === 'in-progress') {
      return <span className="bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">In Progress</span>;
    } else if (status === 'completed') {
      return <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">Completed</span>;
    } else {
      return <span className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full">Pending</span>;
    }
  };

  // Function to render message type icon
  const renderMessageTypeIcon = (type: string) => {
    if (type === 'alert') {
      return <AlertTriangle className="w-5 h-5 text-red-500" />;
    } else if (type === 'update') {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    } else {
      return <MessageSquare className="w-5 h-5 text-blue-500" />;
    }
  };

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
            <Link to="/team" className="text-cyan-400 border-b-2 border-cyan-400 pb-1">Team Coordination</Link>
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
          <Link to="/prediction" className="block py-3 px-6 hover:bg-slate-700">Predictive Modeling</Link>
          <Link to="/team" className="block py-3 px-6 bg-slate-700 text-cyan-400">Team Coordination</Link>
          <Link to="/about" className="block py-3 px-6 hover:bg-slate-700">About</Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Page Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white">Team Coordination Hub</h2>
            <p className="text-gray-400">Manage response teams, tasks, and communications</p>
          </div>

          {/* Tabs */}
          <div className="mb-8">
            <div className="flex border-b border-slate-700">
              <button 
                className={`py-3 px-6 font-medium ${activeTab === 'teams' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-gray-300'}`}
                onClick={() => setActiveTab('teams')}
              >
                <Users className="inline-block mr-2 w-5 h-5" />
                Response Teams
              </button>
              <button 
                className={`py-3 px-6 font-medium ${activeTab === 'tasks' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-gray-300'}`}
                onClick={() => setActiveTab('tasks')}
              >
                <CheckCircle className="inline-block mr-2 w-5 h-5" />
                Tasks
              </button>
              <button 
                className={`py-3 px-6 font-medium ${activeTab === 'communications' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-gray-300'}`}
                onClick={() => setActiveTab('communications')}
              >
                <MessageSquare className="inline-block mr-2 w-5 h-5" />
                Communications
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-slate-800 rounded-xl p-6 shadow-lg">
            {/* Teams Tab */}
            {activeTab === 'teams' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white">Active Response Teams</h3>
                  <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    + Add Team
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-700">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Team Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Members</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Location</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Active Tasks</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Last Active</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {teams.map((team) => (
                        <tr key={team.id} className="hover:bg-slate-700/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-white">{team.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm">{team.members}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm">{team.location}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {renderTeamStatus(team.status)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm">{team.tasks}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-400">{team.lastActive}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button className="text-cyan-400 hover:text-cyan-300 mr-3">View</button>
                            <button className="text-cyan-400 hover:text-cyan-300">Contact</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tasks Tab */}
            {activeTab === 'tasks' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white">Task Management</h3>
                  <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    + New Task
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-700">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Task</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Assigned To</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Priority</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Created</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Deadline</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                      {tasks.map((task) => (
                        <tr key={task.id} className="hover:bg-slate-700/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-white">{task.title}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm">{task.assignedTo}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {renderTaskPriority(task.priority)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {renderTaskStatus(task.status)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-400">{task.created}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm flex items-center">
                              {task.status !== 'completed' && <Clock className="w-4 h-4 mr-1 text-orange-400" />}
                              {task.deadline}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <button className="text-cyan-400 hover:text-cyan-300 mr-3">Edit</button>
                            <button className="text-cyan-400 hover:text-cyan-300">Details</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Communications Tab */}
            {activeTab === 'communications' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white">Communications Log</h3>
                  <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    + New Message
                  </button>
                </div>
                <div className="space-y-4">
                  {communications.map((comm) => (
                    <div key={comm.id} className="border border-slate-700 rounded-lg p-4 hover:border-cyan-500 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center">
                          {renderMessageTypeIcon(comm.type)}
                          <h4 className="font-bold text-white ml-2">{comm.from}</h4>
                        </div>
                        <span className="text-xs text-gray-400">{comm.time}</span>
                      </div>
                      <p className="text-gray-300 mb-3">{comm.message}</p>
                      <div className="flex justify-end space-x-2">
                        <button className="text-cyan-400 hover:text-cyan-300 text-sm">Reply</button>
                        <button className="text-cyan-400 hover:text-cyan-300 text-sm">Forward</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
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

export default TeamCoo;