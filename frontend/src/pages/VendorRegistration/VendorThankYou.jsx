import React from 'react';
import { CheckCircle, Clock, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const VendorThankYou = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center py-8 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 md:p-12 border border-white/40">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          {/* Main Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Application Submitted Successfully!
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your interest in becoming a vendor with Big Bazzar.
          </p>

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 text-left">
            <h2 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              What Happens Next?
            </h2>
            <ul className="space-y-3 text-blue-700">
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">1</span>
                Our team will review your application within 24-48 hours
              </li>
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">2</span>
                You'll receive an email with the approval decision
              </li>
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">3</span>
                Once approved, we'll guide you through the onboarding process
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-center mb-3">
              <Mail className="h-5 w-5 text-teal-600 mr-2" />
              <h3 className="font-semibold text-teal-800">Need Help?</h3>
            </div>
            <p className="text-teal-700">
              If you have any questions, feel free to contact our vendor support team at{' '}
              <a href="mailto:vendors@bigbazzar.com" className="text-teal-600 hover:underline font-medium">
                vendors@bigbazzar.com
              </a>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dash"
              className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg hover:from-teal-600 hover:to-blue-600 transition-all font-medium shadow-lg"
            >
              Go to Dashboard
            </Link>
            <Link
              to="/"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorThankYou;