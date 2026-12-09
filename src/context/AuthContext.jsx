import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { consumeSsoToken, signInViaAlthrow } from '../lib/althrowAuth.js';
import { syncUserProfileRecord } from '../utils/supabaseSync.js';

const AuthContext = createContext({
  user: null,
  session: null,
  loading: true,
  signUp: async () => {},
  signIn: async () => {},
  signOut: async () => {},
  resetPassword: async () => {},
  signInWithGoogle: async () => {}
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get initial session
    const initializeAuth = async () => {
      try {
        // back from www.afaqalilm.com/sso with a one-time token: turn it into a session first
        await consumeSsoToken(supabase);
        const { data: { session: initialSession }, error } = await supabase.auth.getSession();
        if (error) {
          console.warn('Error fetching session:', error.message);
        }
        if (initialSession?.user) {
          setSession(initialSession);
          setUser(initialSession.user);
        } else {
          // demo / fake accounts are gone: drop any leftovers from old versions
          try { localStorage.removeItem('eco_guest_user'); } catch { /* ignore */ }
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (currentSession?.user) {
        setSession(currentSession);
        setUser(currentSession.user);
        syncUserProfileRecord(currentSession.user);
      } else {
        setSession(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // Accounts are ذروة العلم's: signing in, signing up, Google and password resets all happen on
  // afaqalilm.com, which returns the visitor here signed in (one login for every platform).
  const signIn = async () => signInViaAlthrow();
  const signUp = signIn;
  const signInWithGoogle = signIn;

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    setUser(null);
    setSession(null);
  };

  const resetPassword = signIn;

  return (
    <AuthContext.Provider value={{ 
      user, 
      session, 
      loading, 
      signUp, 
      signIn, 
      signOut, 
      resetPassword,
      signInWithGoogle
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
