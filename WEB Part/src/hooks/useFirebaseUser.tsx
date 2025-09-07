// Custom hook to integrate Clerk authentication with Firebase user data storage
import { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { getUserData, saveUserData } from '../services/userService';
import { UserData } from '../types/user.js';

// Hook for managing user data in Firebase
export const useFirebaseUser = () => {
  const { user, isSignedIn } = useUser();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const syncUserData = async () => {
      if (isSignedIn && user) {
        try {
          setLoading(true);
          setError(null);
          
          // Get user data from Firestore
          let firebaseUserData = await getUserData(user.id);
          
          // If user doesn't exist in Firestore, create a new user
          if (!firebaseUserData) {
            const newUserData: UserData = {
              uid: user.id,
              displayName: user.fullName || '',
              email: user.primaryEmailAddress?.emailAddress || '',
              photoURL: user.imageUrl || '',
            };
            
            // Save user data to Firestore
            const saved = await saveUserData(newUserData);
            
            if (saved) {
              firebaseUserData = newUserData;
            } else {
              setError('Failed to save user data');
            }
          }
          
          setUserData(firebaseUserData);
        } catch (err) {
          console.error('Error syncing user data:', err);
          setError('Error syncing user data');
        } finally {
          setLoading(false);
        }
      } else {
        // User is not signed in
        setUserData(null);
        setLoading(false);
      }
    };
    
    syncUserData();
  }, [user, isSignedIn]);
  
  return { userData, loading, error };
};