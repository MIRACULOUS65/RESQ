// User service for storing and retrieving user data from Firestore
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  serverTimestamp, 
  DocumentReference
} from 'firebase/firestore';
import { db } from './firebase';
import { UserData } from '../types/user.js';

// Collection name for users
const USERS_COLLECTION = 'users';

// Get user document reference
const getUserRef = (uid: string): DocumentReference => {
  return doc(db, USERS_COLLECTION, uid);
};

// Get user data from Firestore
export const getUserData = async (uid: string): Promise<UserData | null> => {
  try {
    const userRef = getUserRef(uid);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      return userDoc.data() as UserData;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

// Create or update user data in Firestore
export const saveUserData = async (userData: UserData): Promise<boolean> => {
  try {
    const userRef = getUserRef(userData.uid);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      // Update existing user
      await updateDoc(userRef, {
        ...userData,
        updatedAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      });
    } else {
      // Create new user
      await setDoc(userRef, {
        ...userData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error saving user data:', error);
    return false;
  }
};

// This function is already defined above, removing duplicate

// Update specific user fields
export const updateUserFields = async (uid: string, fields: Partial<UserData>): Promise<boolean> => {
  try {
    const userRef = getUserRef(uid);
    await updateDoc(userRef, {
      ...fields,
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (error) {
    console.error('Error updating user fields:', error);
    return false;
  }
};