import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../services/supabase-client';

const VendorRegistration = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    gstNumber: '',
    productCategories: [],
    businessDescription: '',
    yearsInBusiness: '',
    website: '',
    socialMedia: '',
    termsAccepted: false
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const businessTypes = [
    'Manufacturer',
    'Wholesaler',
    'Retailer',
    'Distributor',
    'Artisan/Craftsman',
    'Service Provider',
    'Other'
  ];

  const productCategories = [
    'Electronics',
    'Fashion & Clothing',
    'Home & Kitchen',
    'Beauty & Personal Care',
    'Sports & Fitness',
    'Books & Stationery',
    'Toys & Games',
    'Automotive',
    'Groceries',
    'Jewelry & Accessories',
    'Furniture',
    'Health & Wellness'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCategoryChange = (category) => {
    setFormData(prev => ({
      ...prev,
      productCategories: prev.productCategories.includes(category)
        ? prev.productCategories.filter(c => c !== category)
        : [...prev.productCategories, category]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        alert('❌ User must be authenticated before submitting form. Please try again after signed in.');
        throw userError;
      }
      
      if (!user) {
        alert('❌ User must be authenticated before submitting form. Please try again after signed in.');
        throw new Error("User not logged in.");
      }

      const { data, error } = await supabase
        .from('sellers')
        .insert([{
          user_id: user.id,
          business_name: formData.businessName,
          business_type: formData.businessType,
          full_name: formData.contactPerson,
          email: formData.email,
          phone: formData.phone,
          business_address: formData.address,
          gst_number: formData.gstNumber,
          product_category: formData.productCategories,
          business_description: formData.businessDescription,
          years_in_business: parseInt(formData.yearsInBusiness) || 0,
          website_url: formData.website,
          social_media_link: formData.socialMedia,
          status: 'pending', // Add status field for approval workflow
          created_at: new Date().toISOString()
        }]);

      if (error) throw error;

      alert('✅ Thank you for your application! Our team will review it and contact you within 24 hours.');
      console.log('Vendor registration saved:', data);

      // Reset form
      setFormData({
        businessName: '',
        businessType: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        gstNumber: '',
        productCategories: [],
        businessDescription: '',
        yearsInBusiness: '',
        website: '',
        socialMedia: '',
        termsAccepted: false
      });

      navigate('/vendor-confirmation');
    } catch (err) {
      console.error('Error submitting vendor registration:', err.message);
      alert('❌ Something went wrong while submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Join Big Bazzar as a Vendor
          </h1>
          <p className="text-gray-600 text-lg">
            Sell your products to millions of customers worldwide
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-teal-600">Business Info</span>
            <span className="text-sm font-medium text-teal-600">Product Details</span>
            <span className="text-sm font-medium text-teal-600">Review & Submit</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-teal-500 to-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 md:p-8 border border-white/40">
          {/* Step 1: Business Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Business Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="Enter your business name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Type *
                  </label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select business type</option>
                    {businessTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="Full name of contact person"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="business@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="+91 9876543210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years in Business
                  </label>
                  <input
                    type="number"
                    name="yearsInBusiness"
                    value={formData.yearsInBusiness}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  placeholder="Complete business address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GST Number
                </label>
                <input
                  type="text"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  placeholder="GSTIN number (if applicable)"
                />
              </div>
            </div>
          )}

          {/* Step 2: Product Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Product Details</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Product Categories *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {productCategories.map(category => (
                    <label key={category} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg hover:bg-teal-50 cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.productCategories.includes(category)}
                        onChange={() => handleCategoryChange(category)}
                        className="rounded text-teal-600 focus:ring-teal-500"
                      />
                      <span className="text-sm text-gray-700">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Description *
                </label>
                <textarea
                  name="businessDescription"
                  value={formData.businessDescription}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  placeholder="Tell us about your business, products, and unique selling points..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="https://yourwebsite.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Social Media
                  </label>
                  <input
                    type="text"
                    name="socialMedia"
                    value={formData.socialMedia}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="Instagram, Facebook, etc."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review & Submit */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Review Your Application</h2>
              
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
                <h3 className="font-semibold text-teal-800 mb-4">Application Summary</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong className="text-gray-700">Business Name:</strong>
                    <p className="text-gray-600">{formData.businessName}</p>
                  </div>
                  <div>
                    <strong className="text-gray-700">Business Type:</strong>
                    <p className="text-gray-600">{formData.businessType}</p>
                  </div>
                  <div>
                    <strong className="text-gray-700">Contact Person:</strong>
                    <p className="text-gray-600">{formData.contactPerson}</p>
                  </div>
                  <div>
                    <strong className="text-gray-700">Email:</strong>
                    <p className="text-gray-600">{formData.email}</p>
                  </div>
                  <div>
                    <strong className="text-gray-700">Phone:</strong>
                    <p className="text-gray-600">{formData.phone}</p>
                  </div>
                  <div>
                    <strong className="text-gray-700">Categories:</strong>
                    <p className="text-gray-600">{formData.productCategories.join(', ') || 'None selected'}</p>
                  </div>
                </div>
                
                <div className="mt-4">
                  <strong className="text-gray-700">Business Description:</strong>
                  <p className="text-gray-600 mt-1">{formData.businessDescription}</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-800 mb-2">What happens next?</h3>
                <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                  <li>Our team will review your application within 24 hours</li>
                  <li>You'll receive an email with the approval decision</li>
                  <li>Once approved, we'll guide you through the onboarding process</li>
                  <li>Banking details will be collected during the onboarding phase</li>
                </ul>
              </div>

              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  required
                  className="mt-1 rounded text-teal-600 focus:ring-teal-500"
                />
                <label className="text-sm text-gray-700">
                  I agree to the <a href="/terms" className="text-teal-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-teal-600 hover:underline">Privacy Policy</a>. 
                  I confirm that all information provided is accurate and I am authorized to represent this business.
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                ← Previous
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all font-medium shadow-lg hover:shadow-xl"
              >
                Next Step →
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting || !formData.termsAccepted}
                className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </form>

        {/* Benefits Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-white/40">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Reach Millions</h3>
            <p className="text-gray-600 text-sm">Access our global customer base</p>
          </div>
          
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-white/40">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Secure Payments</h3>
            <p className="text-gray-600 text-sm">Timely payments and settlements</p>
          </div>
          
          <div className="text-center p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-lg border border-white/40">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Seller Support</h3>
            <p className="text-gray-600 text-sm">Dedicated support team</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorRegistration;