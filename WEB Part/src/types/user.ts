// User data interface
export interface UserData {
  uid: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  createdAt?: any;
  updatedAt?: any;
  lastLogin?: any;
  // Add any additional user fields you want to store
  location?: string;
  preferences?: Record<string, any>;
  role?: string;
}