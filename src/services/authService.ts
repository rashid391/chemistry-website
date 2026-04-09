import { signInWithPopup, signOut, GoogleAuthProvider, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import app, { auth, db } from '../firebase';

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Authentication service
export const authService = {
  // Sign in with Google
  signInWithGoogle: async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      if (user) {
        // Save user to Firestore
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          createdAt: new Date(),
          lastLoginAt: new Date(),
          preferences: {
            theme: 'light',
            language: 'en',
            notifications: true
          }
        });
        
        return { success: true, user };
      }
      
      throw new Error('Sign in failed');
    } catch (error) {
      console.error('Google sign in error:', error);
      return { success: false, error: error.message };
    }
  },

  // Sign out
  signOut: async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false, error: error.message };
    }
  },

  // Get current user
  getCurrentUser: () => {
    return new Promise((resolve) => {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        resolve(user);
      });
      return unsubscribe;
    });
  },

  // Update user preferences
  updatePreferences: async (uid: string, preferences: any) => {
    try {
      await setDoc(doc(db, 'users', uid), {
        preferences: {
          ...preferences,
          updatedAt: new Date()
        }
      });
      return { success: true };
    } catch (error) {
      console.error('Update preferences error:', error);
      return { success: false, error: error.message };
    }
  }
};

export default authService;
