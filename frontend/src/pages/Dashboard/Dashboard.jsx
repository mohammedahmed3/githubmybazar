import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  User,
  ShoppingBag,
  Heart,
  Settings,
  LogOut,
  Package,
  CreditCard,
  MapPin,
  Bell,
  Star,
} from "lucide-react";
import { supabase } from "../../services/supabase-client";
import AdminDashboard from "../AdminDashboard/AdminDashboard";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        // Fetch complete profile data in one call
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        if (error) {
          console.error('Error fetching profile:', error);
          // Create fallback user data object
          setUserData({
            full_name: user.email?.split("@")[0] || "User",
            email: user.email,
            phone: "",
            address: "",
            role: "customer",
            created_at: user.created_at
          });
          console.log(userData);
        } else {
          // Combine auth user data with profile data
          setUserData({
            ...profile,
            email: user.email,
            created_at: profile.created_at || user.created_at
          });
        }
      } catch (error) {
        console.error('Unexpected error:', error);
        setUserData({
          full_name: user.email?.split("@")[0] || "User",
          email: user.email,
          phone: "",
          address: "",
          role: "",
          created_at: user.created_at
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [user]);

  const handleLogout = () => {
    logout();
  };

  // Check if user is admin
  const isAdmin = userData?.role === 'admin';
  
  // Get display name with fallback
  const displayName = userData?.first_name || userData?.email?.split("@")[0] || "User";
  
  // Get member since date
  const memberSince = userData?.created_at 
    ? new Date(userData.created_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long' 
      })
    : 'January 2024';

  // Mock data
  const stats = [
    { icon: ShoppingBag, value: '12', label: 'Total Orders', color: 'bg-blue-100 text-blue-600' },
    { icon: Heart, value: '8', label: 'Wishlist Items', color: 'bg-pink-100 text-pink-600' },
    { icon: CreditCard, value: '$1,247', label: 'Total Spent', color: 'bg-green-100 text-green-600' },
    { icon: Star, value: '4.8', label: 'Avg Rating', color: 'bg-amber-100 text-amber-600' }
  ];

  const recentOrders = [
    { id: 'ORD-2451', date: 'Oct 15, 2024', status: 'Delivered', amount: '$147.99', items: 3 },
    { id: 'ORD-2452', date: 'Oct 12, 2024', status: 'Processing', amount: '$89.99', items: 1 },
    { id: 'ORD-2453', date: 'Oct 10, 2024', status: 'Shipped', amount: '$324.50', items: 5 }
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-white">
        <aside className="w-64 bg-white/80 backdrop-blur-xl shadow-lg border-r border-teal-100/50 p-6 flex flex-col justify-between">
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Big Bazzaar
              </h2>
              <p className="text-sm text-gray-500 mt-1">Dashboard</p>
            </div>
          </div>
        </aside>
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </main>
      </div>
    );
  }

  // Show Admin Dashboard if user is admin, otherwise User Dashboard
  if (isAdmin) {
    return <AdminDashboard />;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-xl shadow-lg border-r border-teal-100/50 p-6 flex flex-col justify-between">
        <div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Big Bazzaar
            </h2>
            <p className="text-sm text-gray-500 mt-1">Dashboard</p>
          </div>
          
          <nav className="flex flex-col space-y-2">
            <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium">
              <User className="w-5 h-5" /> 
              Profile
            </a>
            <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium">
              <ShoppingBag className="w-5 h-5" /> 
              Orders
            </a>
            <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium">
              <Heart className="w-5 h-5" /> 
              Wishlist
            </a>
            <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium">
              <MapPin className="w-5 h-5" /> 
              Addresses
            </a>
            <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium">
              <Bell className="w-5 h-5" /> 
              Notifications
            </a>
            <a href="#" className="flex items-center gap-3 p-3 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all duration-200 font-medium">
              <Settings className="w-5 h-5" /> 
              Settings
            </a>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 font-medium"
        >
          <LogOut className="w-5 h-5" /> 
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {displayName}! 👋
          </h1>
          <p className="text-gray-600">Here's what's happening with your account today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Card */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-teal-500" />
              Profile Information
            </h2>
            <div className="space-y-3 text-gray-600">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-800">Name:</span>
                <span>{displayName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-800">Email:</span>
                <span>{userData?.email}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-800">Phone:</span>
                <span>{userData?.phone || "Not set"}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-800">Member Since:</span>
                <span>{memberSince}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-medium text-gray-800">Role:</span>
                <span className="capitalize">{userData?.role || "customer"}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-medium text-gray-800">Loyalty Points:</span>
                <span className="text-teal-600 font-semibold">1,250 pts</span>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-teal-500" />
                Recent Orders
              </h2>
              <a href="#" className="text-teal-600 hover:text-teal-700 font-medium text-sm transition-colors">
                View All →
              </a>
            </div>

            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-teal-100/50"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-teal-100 rounded-lg">
                      <Package className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{order.id}</p>
                      <p className="text-sm text-gray-500">{order.date} • {order.items} items</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">{order.amount}</p>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      order.status === 'Delivered' 
                        ? 'bg-green-100 text-green-800'
                        : order.status === 'Shipped'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/40">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center gap-3 p-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium">
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </button>
            <button className="flex items-center gap-3 p-4 bg-white border border-teal-200 text-teal-600 rounded-xl hover:bg-teal-50 transition-all duration-200 font-medium">
              <Heart className="w-5 h-5" />
              View Wishlist
            </button>
            <button className="flex items-center gap-3 p-4 bg-white border border-teal-200 text-teal-600 rounded-xl hover:bg-teal-50 transition-all duration-200 font-medium">
              <MapPin className="w-5 h-5" />
              Manage Addresses
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}