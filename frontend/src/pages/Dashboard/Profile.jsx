import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../services/supabase-client';
import { User, Phone, MapPin, Save, Edit, Shield } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [profileData, setProfileData] = useState({
    id: '',
    full_name: '',
    phone: '',
    address: '',
    role: 'customer',
    created_at: ''
  });
  useEffect(() => {
    console.log('=== DEBUG USER DATA ===');
    console.log('Auth User:', user);
    
    if (user) {
      supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()
        .then(({ data, error }) => {
          console.log('Profile Data:', data);
          console.log('Profile Error:', error);
        });
    }
  }, [user]);

  // Fetch user profile data from Supabase
  useEffect(() => {
    const fetchProfileData = async () => {
      if (!user) {
        console.log('No user found in auth context');
        return;
      }
      
      setIsLoading(true);
      setError('');
      
      try {
        console.log('Fetching profile for user:', user.id);
        
        // Fetch profile from 'profiles' table
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (error) {
          console.error('Error fetching profile data:', error);
          
          // If profile doesn't exist, create one
          if (error.code === 'PGRST116') {
            console.log('Profile not found, creating new profile...');
            await createProfile();
            return;
          }
          
          setError(`Error loading profile: ${error.message}`);
          return;
        }

        if (data) {
          console.log('Profile data loaded:', data);
          setProfileData(data);
        } else {
          console.log('No profile data returned');
          await createProfile();
        }
      } catch (error) {
        console.error('Error in fetchProfileData:', error);
        setError(`Unexpected error: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfileData();
  }, [user]);

  // Create initial profile if it doesn't exist
  const createProfile = async () => {
    try {
      const defaultName = user?.email?.split('@')[0] || 'User';
      console.log('Creating profile with name:', defaultName);
      
      const { data, error } = await supabase
        .from('profiles')
        .insert([
          { 
            id: user.id,
            full_name: defaultName,
            phone: '',
            address: '',
            role: 'customer'
          }
        ])
        .select()
        .single();

      if (error) {
        console.error('Error creating profile:', error);
        
        // If there's still recursion, use a different approach
        if (error.message.includes('recursion')) {
          await createProfileFallback();
          return;
        }
        
        setError(`Error creating profile: ${error.message}`);
        return;
      }
      
      console.log('Profile created successfully:', data);
      setProfileData(data);
    } catch (error) {
      console.error('Error in createProfile:', error);
      setError(`Create error: ${error.message}`);
    }
  };

  // Fallback method if recursion persists
  const createProfileFallback = async () => {
    try {
      console.log('Using fallback profile creation method');
      
      // Use a direct API call or different approach
      const { error } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          full_name: user?.email?.split('@')[0] || 'User',
          phone: '',
          address: '',
          role: 'customer'
        });

      if (error) {
        throw error;
      }
      
      // Manually set the profile data since we can't get the returned data
      setProfileData({
        id: user.id,
        full_name: user?.email?.split('@')[0] || 'User',
        phone: '',
        address: '',
        role: 'customer',
        created_at: new Date().toISOString()
      });
      
      console.log('Fallback profile creation successful');
    } catch (error) {
      console.error('Error in fallback creation:', error);
      setError(`Unable to create profile. Please contact support.`);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: profileData.full_name,
          phone: profileData.phone,
          address: profileData.address,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) {
        console.error('Update error:', error);
        throw error;
      }
      
      alert('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      setError(`Update error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'Recently joined';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get initials for avatar
  const getInitials = () => {
    if (profileData.full_name && profileData.full_name.trim() !== '') {
      return profileData.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return user?.email?.charAt(0).toUpperCase() || 'U';
  };

  const getDisplayName = () => {
    if (profileData.full_name && profileData.full_name.trim() !== '') {
      return profileData.full_name;
    }
    return user?.email || 'User';
  };

  if (isLoading && !isEditing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
            Profile Settings
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your personal information and contact details
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 rounded-lg">
            <h3 className="font-semibold text-red-800 mb-2">Error</h3>
            <p className="text-red-700 text-sm">{error}</p>
            <p className="text-red-600 text-xs mt-2">
              If this persists, please check your RLS policies or contact support.
            </p>
          </div>
        )}

        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 border border-white/40">
          {/* Profile Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {getInitials()}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {getDisplayName()}
                </h2>
                <p className="text-gray-600">{user?.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Shield size={14} className="text-teal-500" />
                  <span className="text-sm text-gray-500 capitalize">
                    {profileData.role || 'customer'}
                  </span>
                  <span className="text-sm text-gray-400">
                    • Member since {formatDate(profileData.created_at)}
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsEditing(!isEditing)}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors disabled:opacity-50"
            >
              {isEditing ? <Save size={18} /> : <Edit size={18} />}
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-teal-500" />
                  Personal Information
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      value={profileData.full_name || ''}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-500"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Email cannot be changed
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-teal-500" />
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone || ''}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-teal-500" />
                  Address Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Address
                    </label>
                    <textarea
                      name="address"
                      value={profileData.address || ''}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
                      placeholder="Enter your complete address including street, city, state, and zip code"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  disabled={isLoading}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 disabled:opacity-50 transition-all font-medium shadow-lg"
                >
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}