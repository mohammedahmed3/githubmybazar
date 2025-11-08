// import React, { createContext, useContext, useEffect, useState } from 'react';
// import { supabase } from '../services/supabase-client'; 

// const AuthContext = createContext();

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [userProfile, setUserProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Function to fetch user profile
//   const fetchUserProfile = async (userId) => {
//     try {
//       const { data: profile, error } = await supabase
//         .from('profiles')
//         .select('*')
//         .eq('id', userId)
//         .single();

//       if (error) {
//         console.error('Error fetching user profile:', error);
//         setUserProfile(null);
//       } else {
//         setUserProfile(profile);
//       }
//     } catch (error) {
//       console.error('Error in fetchUserProfile:', error);
//       setUserProfile(null);
//     }
//   };

//   useEffect(() => {
//     // Get initial session
//     supabase.auth.getSession().then(async ({ data: { session } }) => {
//       setUser(session?.user ?? null);
      
//       // Fetch profile if user exists
//       if (session?.user) {
//         await fetchUserProfile(session.user.id);
//       } else {
//         setUserProfile(null);
//       }
      
//       setLoading(false);
//     });

//     // Listen for auth changes
//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange(async (_event, session) => {
//       setUser(session?.user ?? null);
      
//       // Fetch profile when auth state changes
//       if (session?.user) {
//         await fetchUserProfile(session.user.id);
//       } else {
//         setUserProfile(null);
//       }
      
//       setLoading(false);
//     });

//     return () => subscription.unsubscribe();
//   }, []);

//   const value = {
//     user,
//     userProfile,
//     loading,
//     signOut: () => supabase.auth.signOut(),
//     refreshProfile: () => user && fetchUserProfile(user.id),
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {/* REMOVE the loading check here - let components handle loading states */}
//       {children}
//     </AuthContext.Provider>
//   );
// };
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../services/supabase-client'; 

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    signOut: () => supabase.auth.signOut(),
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};