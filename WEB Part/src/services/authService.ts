// Authentication service to integrate Firebase Auth with Clerk
import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { 
  signInWithCustomToken, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { useUser } from '@clerk/clerk-react';

// Function to sign in with Clerk token
export const signInWithClerk = async (clerkToken: string) => {
  try {
    // In a real implementation, you would exchange the Clerk token for a Firebase custom token
    // through a secure backend endpoint
    // For now, we'll simulate this with a direct Firebase sign-in
    await signInWithCustomToken(auth, clerkToken);
    return true;
  } catch (error) {
    console.error('Error signing in with Clerk token:', error);
    return false;
  }
};

// Function to sign out
export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    return true;
  } catch (error) {
    console.error('Error signing out:', error);
    return false;
  }
};

// Hook to get the current Firebase user
export const useFirebaseUser = (callback: (user: FirebaseUser | null) => void) => {
  onAuthStateChanged(auth, (user) => {
    callback(user);
  });
};

// Hook to sync Clerk user with Firebase
export const useClerkFirebaseSync = () => {
  const { user, isSignedIn } = useUser();
  const [isSynced, setIsSynced] = useState(false);
  
  useEffect(() => {
    // When Clerk user changes, sync with Firebase
    if (isSignedIn && user) {
      // In a real implementation, you would get a Firebase token from your backend
      // For now, we'll just log the user info
      console.log('Clerk user signed in:', user.id);
      // You would call signInWithClerk here with the token from your backend
      setIsSynced(true);
    } else {
      setIsSynced(false);
    }
  }, [user, isSignedIn]);
  
  return { isSignedIn, isSynced };
};