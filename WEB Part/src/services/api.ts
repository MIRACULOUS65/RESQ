// API service for fetching disaster data

// Types for our data models
import type { ReactNode } from 'react';

export interface DisasterAlert {
  id: number;
  title: string;
  type: string;
  level: string;
  time: string;
  description: string;
  metrics: {
    name: string;
    value: string;
    icon?: ReactNode;
  }[];
}

export interface DisasterPrediction {
  day: number;
  projections: {
    id: number;
    title: string;
    value: string;
    change: string;
    confidence: number;
  }[];
  resources: {
    id: number;
    title: string;
    value: string;
    recommendation: string;
  }[];
}

export interface Team {
  id: number;
  name: string;
  members: number;
  location: string;
  status: string;
  tasks: number;
  lastActive: string;
}

export interface Task {
  id: number;
  title: string;
  assignedTo: string;
  priority: string;
  status: string;
  created: string;
  deadline: string;
}

export interface Communication {
  id: number;
  from: string;
  message: string;
  time: string;
  type: string;
}

// Mock data for disaster alerts
const mockAlerts: DisasterAlert[] = [
  {
    id: 1,
    title: 'Mumbai Floods',
    type: 'flood',
    level: 'severe',
    time: '2 hours ago',
    description: 'Heavy rainfall has caused severe flooding in Mumbai suburbs. Multiple areas reporting water levels above 3 feet.',
    metrics: [
      { name: 'Rainfall', value: '205mm' },
      { name: 'Wind Speed', value: '45km/h' },
      { name: 'Water Level', value: '3.2ft' },
    ]
  },
  {
    id: 2,
    title: 'Delhi Heatwave',
    type: 'heatwave',
    level: 'warning',
    time: '5 hours ago',
    description: 'Extreme temperatures recorded across Delhi NCR. Elderly and children advised to stay indoors.',
    metrics: [
      { name: 'Temperature', value: '46°C' },
      { name: 'Humidity', value: '15%' },
      { name: 'Duration', value: '72hrs' },
    ]
  },
  {
    id: 3,
    title: 'Chennai Cyclone',
    type: 'cyclone',
    level: 'severe',
    time: '1 hour ago',
    description: 'Cyclone approaching Chennai coastline. Expected landfall within 24 hours. Evacuation orders issued for coastal areas.',
    metrics: [
      { name: 'Wind Speed', value: '120km/h' },
      { name: 'Rainfall', value: '150mm' },
      { name: 'Storm Surge', value: '2.5m' },
    ]
  },
];

// Mock data for disaster predictions
const mockPredictions: DisasterPrediction[] = [
  {
    day: 1,
    projections: [
      { id: 1, title: 'Flood Extent', value: '12.5 sq km', change: '+2.3', confidence: 85 },
      { id: 2, title: 'Affected Population', value: '45,000', change: '+5,000', confidence: 82 },
      { id: 3, title: 'Infrastructure Impact', value: 'Moderate', change: 'Stable', confidence: 78 }
    ],
    resources: [
      { id: 1, title: 'Emergency Shelters', value: '8', recommendation: 'Increase to 12' },
      { id: 2, title: 'Medical Teams', value: '5', recommendation: 'Increase to 8' },
      { id: 3, title: 'Relief Supplies', value: '3 days', recommendation: 'Stock for 7 days' }
    ]
  },
  {
    day: 3,
    projections: [
      { id: 1, title: 'Flood Extent', value: '18.7 sq km', change: '+6.2', confidence: 75 },
      { id: 2, title: 'Affected Population', value: '62,000', change: '+17,000', confidence: 72 },
      { id: 3, title: 'Infrastructure Impact', value: 'Severe', change: 'Worsening', confidence: 68 }
    ],
    resources: [
      { id: 1, title: 'Emergency Shelters', value: '12', recommendation: 'Increase to 18' },
      { id: 2, title: 'Medical Teams', value: '8', recommendation: 'Increase to 12' },
      { id: 3, title: 'Relief Supplies', value: '7 days', recommendation: 'Stock for 14 days' }
    ]
  },
  {
    day: 7,
    projections: [
      { id: 1, title: 'Flood Extent', value: '10.3 sq km', change: '-8.4', confidence: 65 },
      { id: 2, title: 'Affected Population', value: '38,000', change: '-24,000', confidence: 62 },
      { id: 3, title: 'Infrastructure Impact', value: 'Moderate', change: 'Improving', confidence: 70 }
    ],
    resources: [
      { id: 1, title: 'Emergency Shelters', value: '18', recommendation: 'Maintain' },
      { id: 2, title: 'Medical Teams', value: '12', recommendation: 'Maintain' },
      { id: 3, title: 'Relief Supplies', value: '14 days', recommendation: 'Maintain' }
    ]
  }
];

// Mock data for teams
const mockTeams: Team[] = [
  {
    id: 1,
    name: 'Alpha Response',
    members: 8,
    location: 'North Mumbai',
    status: 'active',
    tasks: 5,
    lastActive: '2 mins ago'
  },
  {
    id: 2,
    name: 'Bravo Medical',
    members: 12,
    location: 'Central Mumbai',
    status: 'active',
    tasks: 3,
    lastActive: '15 mins ago'
  },
  {
    id: 3,
    name: 'Charlie Rescue',
    members: 6,
    location: 'South Mumbai',
    status: 'standby',
    tasks: 0,
    lastActive: '1 hour ago'
  },
  {
    id: 4,
    name: 'Delta Support',
    members: 10,
    location: 'East Mumbai',
    status: 'active',
    tasks: 2,
    lastActive: '5 mins ago'
  }
];

// Mock data for tasks
const mockTasks: Task[] = [
  {
    id: 1,
    title: 'Evacuate Dharavi Sector 3',
    assignedTo: 'Alpha Response',
    priority: 'high',
    status: 'in-progress',
    created: '2 hours ago',
    deadline: '1 hour'
  },
  {
    id: 2,
    title: 'Medical Camp at Kurla',
    assignedTo: 'Bravo Medical',
    priority: 'medium',
    status: 'in-progress',
    created: '5 hours ago',
    deadline: '3 hours'
  },
  {
    id: 3,
    title: 'Rescue Operation at Sion',
    assignedTo: 'Alpha Response',
    priority: 'high',
    status: 'completed',
    created: '8 hours ago',
    deadline: 'Completed'
  },
  {
    id: 4,
    title: 'Supply Distribution at Andheri',
    assignedTo: 'Delta Support',
    priority: 'medium',
    status: 'in-progress',
    created: '3 hours ago',
    deadline: '5 hours'
  },
  {
    id: 5,
    title: 'Infrastructure Assessment at Bandra',
    assignedTo: 'Alpha Response',
    priority: 'low',
    status: 'pending',
    created: '1 hour ago',
    deadline: '12 hours'
  }
];

// Mock data for communications
const mockCommunications: Communication[] = [
  {
    id: 1,
    from: 'Alpha Response',
    message: 'Evacuation of Dharavi Sector 3 is 60% complete. Facing resistance from some residents.',
    time: '15 mins ago',
    type: 'update'
  },
  {
    id: 2,
    from: 'Command Center',
    message: 'All teams be advised: Water levels expected to rise another 2 feet in the next 6 hours.',
    time: '30 mins ago',
    type: 'alert'
  },
  {
    id: 3,
    from: 'Bravo Medical',
    message: 'Medical camp at Kurla is operational. Current capacity: 50 patients. Supplies sufficient for 24 hours.',
    time: '45 mins ago',
    type: 'update'
  },
  {
    id: 4,
    from: 'Delta Support',
    message: 'Request additional water purification tablets for Andheri distribution center.',
    time: '1 hour ago',
    type: 'request'
  },
  {
    id: 5,
    from: 'Command Center',
    message: 'Weather update: Heavy rainfall expected to continue for next 12 hours. All teams maintain caution.',
    time: '2 hours ago',
    type: 'alert'
  }
];

// API service class
class ApiService {
  // Get all disaster alerts
  async getDisasterAlerts(): Promise<DisasterAlert[]> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockAlerts);
      }, 500);
    });
  }

  // Get disaster predictions
  async getDisasterPredictions(): Promise<DisasterPrediction[]> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockPredictions);
      }, 500);
    });
  }

  // Get teams
  async getTeams(): Promise<Team[]> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockTeams);
      }, 500);
    });
  }

  // Get tasks
  async getTasks(): Promise<Task[]> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockTasks);
      }, 500);
    });
  }

  // Get communications
  async getCommunications(): Promise<Communication[]> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCommunications);
      }, 500);
    });
  }

  // Add a new task
  async addTask(task: Omit<Task, 'id'>): Promise<Task> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTask: Task = {
          ...task,
          id: mockTasks.length + 1,
        };
        mockTasks.push(newTask);
        resolve(newTask);
      }, 500);
    });
  }

  // Add a new communication
  async addCommunication(communication: Omit<Communication, 'id'>): Promise<Communication> {
    // Simulate API call delay
    return new Promise((resolve) => {
      setTimeout(() => {
        const newCommunication: Communication = {
          ...communication,
          id: mockCommunications.length + 1,
        };
        mockCommunications.push(newCommunication);
        resolve(newCommunication);
      }, 500);
    });
  }
}

// Export a singleton instance
export const apiService = new ApiService();