// hooks/useUserProfile.js
import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase-client';
import { useAuth } from '../context/AuthContext';

export const useUserProfile = () => {
  const { user } = useAuth();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!user) {
        setUserProfile(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('role, first_name') // Only fetch what you need
          .eq('id', user.id)
          .single();

        if (error) {
          console.error('Error fetching user profile:', error);
          setUserProfile(null);
        } else {
          setUserProfile(profile);
        }
      } catch (error) {
        console.error('Error in useUserProfile:', error);
        setUserProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [user]);

  return { userProfile, loading };
};