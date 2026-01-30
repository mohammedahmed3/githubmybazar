import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase-client';
import { 
  Users, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  Eye,
  Search,
  Filter,
  Shield,
  Mail,
  RefreshCw,
  Send
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('vendors');
  const [vendorRequests, setVendorRequests] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [emailLogs, setEmailLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isEmailLoading, setIsEmailLoading] = useState(false);


  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (activeTab === 'emails') {
      fetchEmailLogs();
    }
  }, [activeTab]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch pending vendor requests
      const { data: vendors, error: vendorError } = await supabase
        .from('sellers')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: false });
        console.log(vendors);

      if (vendorError) throw vendorError;

      // Fetch contact messages (assuming you have a 'contact_messages' table)
      // const { data: messages, error: messageError } = await supabase
      //   .from('contact_messages')
      //   .select('*')
      //   .order('created_at', { ascending: false });

      // if (messageError) throw messageError;

      setVendorRequests(vendors || []);
      // setContactMessages(messages || []);
    } 
    catch (error) {
      console.error('Error fetching data:', error);
      alert('Error loading data');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmailLogs = async () => {
    setIsEmailLoading(true);
    try {
      const { data: logs, error } = await supabase
        .from('email_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setEmailLogs(logs || []);
    } catch (error) {
      console.error('Error fetching email logs:', error);
      alert('Error loading email logs');
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleResendEmail = async (log) => {
    setIsEmailLoading(true);
    try {
      const { error } = await supabase.functions.invoke('send-confirmation', {
        body: {
          email: log.email,
          userId: log.user_id,
          firstName: log.payload?.firstName || '',
          type: log.type || 'confirmation',
          resend: true
        }
      });
      if (error) throw error;
      await fetchEmailLogs();
      alert('Email resent successfully.');
    } catch (error) {
      console.error('Error resending email:', error);
      alert('Failed to resend email.');
    } finally {
      setIsEmailLoading(false);
    }
  };

  const handleVendorAction = async (vendorId, action) => {
    try {
      console.log('Starting vendor action:', action, 'for vendor ID:', vendorId);
      
      // First, get the vendor data to get the user_id
      const { data: vendor, error: vendorError } = await supabase
        .from('sellers')
        .select('user_id, business_name')
        .eq('id', vendorId)
        .single();
  
      if (vendorError) {
        console.error('Error fetching vendor:', vendorError);
        throw vendorError;
      }
  
      console.log('Found vendor:', vendor);
      console.log('User ID to update:', vendor.user_id);
  
      if (action === 'approved') {
        // 1. Update seller status to 'approved'
        console.log('Updating seller status...');
        const { error: updateError } = await supabase
          .from('sellers')
          .update({ 
            status: action,
            approved_at: new Date().toISOString()
          })
          .eq('id', vendorId);
  
        if (updateError) {
          console.error('Error updating seller:', updateError);
          throw updateError;
        }
        console.log('Seller status updated successfully');
  
        // 2. ALSO update user role in profiles table to 'seller'
        console.log('Updating profile role...');
        const { error: roleError } = await supabase
          .from('profiles')
          .update({ role: 'seller' })
          .eq('id', vendor.user_id);
  
        if (roleError) {
          console.error('Error updating profile role:', roleError);
          throw roleError;
        }
        console.log('Profile role updated successfully');
  
        alert(`Vendor ${vendor.business_name} approved successfully!`);
  
      } else if (action === 'rejected') {
        // For rejection, just update the status
        const { error: updateError } = await supabase
          .from('sellers')
          .update({ 
            status: action,
            approved_at: new Date().toISOString()
          })
          .eq('id', vendorId);
  
        if (updateError) throw updateError;
        alert(`Vendor application rejected.`);
      }
  
      // Update local state - remove from pending list
      setVendorRequests(prev => prev.filter(vendor => vendor.id !== vendorId));
      
    } catch (error) {
      console.error('Error in handleVendorAction:', error);
      alert('Error processing request');
    }
  };

  // const markMessageAsRead = async (messageId) => {
  //   try {
  //     const { error } = await supabase
  //       .from('contact_messages')
  //       .update({ is_read: true })
  //       .eq('id', messageId);

  //     if (error) throw error;

  //     setContactMessages(prev => 
  //       prev.map(msg => 
  //         msg.id === messageId ? { ...msg, is_read: true } : msg
  //       )
  //     );
  //   } catch (error) {
  //     console.error('Error marking message as read:', error);
  //   }
  // };


  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-500">Manage vendor requests and customer messages</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Vendors</p>
                <p className="text-2xl font-semibold text-gray-900">{vendorRequests.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <MessageSquare className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Contact Messages</p>
                <p className="text-2xl font-semibold text-gray-900">{contactMessages.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Filter className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Unread Messages</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {contactMessages.filter(msg => !msg.is_read).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('vendors')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'vendors'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="h-5 w-5 mr-2" />
                Vendor Requests ({vendorRequests.length})
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'messages'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <MessageSquare className="h-5 w-5 mr-2" />
                Contact Messages ({contactMessages.length})
              </button>
              <button
                onClick={() => setActiveTab('emails')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'emails'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Mail className="h-5 w-5 mr-2" />
                Email Logs ({emailLogs.length})
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'vendors' && (
              <VendorRequestsTab 
                vendors={vendorRequests}
                onViewVendor={setSelectedVendor}
                onVendorAction={handleVendorAction}
                onExport={() => exportData(vendorRequests, 'vendor_requests.csv')}
              />
            )}

            {activeTab === 'messages' && (
              <ContactMessagesTab 
                messages={contactMessages}
                onViewMessage={setSelectedMessage}
                onMarkAsRead={markMessageAsRead}
                onExport={() => exportData(contactMessages, 'contact_messages.csv')}
              />
            )}

            {activeTab === 'emails' && (
              <EmailLogsTab
                logs={emailLogs}
                isLoading={isEmailLoading}
                onRefresh={fetchEmailLogs}
                onResend={handleResendEmail}
              />
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedVendor && (
        <VendorDetailModal 
          vendor={selectedVendor}
          onClose={() => setSelectedVendor(null)}
          onAction={handleVendorAction}
        />
      )}

      {selectedMessage && (
        <MessageDetailModal 
          message={selectedMessage}
          onClose={() => setSelectedMessage(null)}
          onMarkAsRead={markMessageAsRead}
        />
      )}
    </div>
  );
};

// Vendor Requests Tab Component
const VendorRequestsTab = ({ vendors, onViewVendor, onVendorAction }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Pending Vendor Applications</h2>
        <div className="flex space-x-3">
        </div>
      </div>

      {vendors.length === 0 ? (
        <div className="text-center py-12">
          <Users className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No pending requests</h3>
          <p className="mt-1 text-sm text-gray-500">All vendor applications have been processed.</p>
        </div>
      ) : (
        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Business
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {vendors.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{vendor.business_name}</div>
                    <div className="text-sm text-gray-500">{vendor.business_type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{vendor.full_name}</div>
                    <div className="text-sm text-gray-500">{vendor.email}</div>
                    <div className="text-sm text-gray-500">{vendor.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {vendor.business_type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(vendor.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => onViewVendor(vendor)}
                        className="text-blue-600 hover:text-blue-900 flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                      <button
                        onClick={() => onVendorAction(vendor.id, 'approved')}
                        className="text-green-600 hover:text-green-900 flex items-center"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </button>
                      <button
                        onClick={() => onVendorAction(vendor.id, 'rejected')}
                        className="text-red-600 hover:text-red-900 flex items-center"
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Contact Messages Tab Component
const ContactMessagesTab = ({ messages, onViewMessage, onMarkAsRead }) => {
  const unreadMessages = messages.filter(msg => !msg.is_read);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Contact Messages
          {unreadMessages.length > 0 && (
            <span className="ml-2 bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {unreadMessages.length} unread
            </span>
          )}
        </h2>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-12">
          <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No messages</h3>
          <p className="mt-1 text-sm text-gray-500">No contact messages have been received yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`bg-white border rounded-lg p-4 hover:shadow-md transition-shadow ${
                !message.is_read ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{message.name}</h3>
                    <span className="text-sm text-gray-500">{message.email}</span>
                    {!message.is_read && (
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 line-clamp-2">{message.message}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>Subject: {message.subject}</span>
                    <span>{new Date(message.created_at).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => onViewMessage(message)}
                    className="text-blue-600 hover:text-blue-900 p-1"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  {!message.is_read && (
                    <button
                      onClick={() => onMarkAsRead(message.id)}
                      className="text-green-600 hover:text-green-900 p-1"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const EmailLogsTab = ({ logs, isLoading, onRefresh, onResend }) => {
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading email logs...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Email Logs</h2>
        <button
          onClick={onRefresh}
          className="flex items-center text-sm text-blue-600 hover:text-blue-900"
        >
          <RefreshCw className="h-4 w-4 mr-1" />
          Refresh
        </button>
      </div>

      {logs.length === 0 ? (
        <div className="text-center py-12">
          <Mail className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No emails yet</h3>
          <p className="mt-1 text-sm text-gray-500">Email events will show up here.</p>
        </div>
      ) : (
        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
          <table className="min-w-full divide-y divide-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{log.email}</div>
                    <div className="text-sm text-gray-500">{log.user_id || 'Guest'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      log.status === 'sent'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => onResend(log)}
                      className="text-blue-600 hover:text-blue-900 flex items-center"
                    >
                      <Send className="h-4 w-4 mr-1" />
                      Resend
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Vendor Detail Modal
// Vendor Detail Modal - Fixed Version
const VendorDetailModal = ({ vendor, onClose, onAction }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{vendor.business_name}</h2>
            <button 
              onClick={onClose} 
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="font-medium text-gray-700">Business Type:</label>
                  <p className="text-gray-600">{vendor.business_type}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-700">Contact Person:</label>
                  <p className="text-gray-600">{vendor.full_name}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-700">Email:</label>
                  <p className="text-gray-600">{vendor.email}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-700">Phone:</label>
                  <p className="text-gray-600">{vendor.phone}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-700">Years in Business:</label>
                  <p className="text-gray-600">{vendor.years_in_business || 'Not specified'}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-700">GST Number:</label>
                  <p className="text-gray-600">{vendor.gst_number || 'Not provided'}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="font-medium text-gray-700">Categories:</label>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {vendor.product_category && vendor.product_category.map ? (
                      vendor.product_category.map((category, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {category}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500">No categories selected</span>
                    )}
                  </div>
                </div>
                <div>
                  <label className="font-medium text-gray-700">Website:</label>
                  <p className="text-gray-600">{vendor.website_url || 'Not provided'}</p>
                </div>
                <div>
                  <label className="font-medium text-gray-700">Social Media:</label>
                  <p className="text-gray-600">{vendor.social_media_link || 'Not provided'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Description</h3>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">
              {vendor.business_description || 'No description provided'}
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Address</h3>
            <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">
              {vendor.business_address || 'No address provided'}
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t">
            <button
              onClick={() => {
                onAction(vendor.id, 'rejected');
                onClose();
              }}
              className="px-4 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50 transition-colors"
            >
              Reject Application
            </button>
            <button
              onClick={() => {
                onAction(vendor.id, 'approved');
                onClose();
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Approve Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Message Detail Modal
const MessageDetailModal = ({ message, onClose, onMarkAsRead }) => {
  useEffect(() => {
    if (!message.is_read) {
      onMarkAsRead(message.id);
    }
  }, [message, onMarkAsRead]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{message.subject}</h2>
              <p className="text-gray-600">
                From: {message.name} ({message.email})
              </p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <XCircle className="h-6 w-6" />
            </button>
          </div>

          <div className="mb-4">
            <label className="font-medium text-gray-700">Received:</label>
            <p className="text-gray-600">
              {new Date(message.created_at).toLocaleString()}
            </p>
          </div>

          <div>
            <label className="font-medium text-gray-700">Message:</label>
            <div className="mt-2 bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 whitespace-pre-wrap">{message.message}</p>
            </div>
          </div>

          <div className="flex justify-end pt-6 border-t mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
