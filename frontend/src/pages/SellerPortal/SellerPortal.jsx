import React, { useState, useEffect } from 'react';
// import { supabase } from '../../services/supabase-client';
import { 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  BarChart3, 
  Settings,
  ShoppingBag,
  DollarSign,
  Users,
  Eye
} from 'lucide-react';
import ProductFormModal from './ProductFormModal';
// import ProductFormModal from './ProductFormModal';

const SellerPortal = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [sellerProfile, setSellerProfile] = useState(null);

  useEffect(() => {
    fetchSellerData();
  }, []);

  const fetchSellerData = async () => {
    try {
      // const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        alert('Please login to access seller portal');
        return;
      }

      // Fetch seller profile
      // const { data: seller, error: sellerError } = await supabase
      //   .from('sellers')
      //   .select('*')
      //   .eq('user_id', user.id)
      //   .eq('status', 'approved')
      //   .single();

      // if (sellerError || !seller) {
      //   alert('You are not an approved vendor or your application is still pending');
      //   return;
      // }

      setSellerProfile(seller);

      // Fetch seller's products
      // const { data: sellerProducts, error: productsError } = await supabase
      //   .from('products')
      //   .select('*')
      //   .eq('seller_id', user.id)
      //   .order('created_at', { ascending: false });

      if (productsError) throw productsError;

      setProducts(sellerProducts || []);
    } catch (error) {
      console.error('Error fetching seller data:', error);
      alert('Error loading seller portal');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    // try {
    //   const { error } = await supabase
    //     .from('products')
    //     .delete()
    //     .eq('id', productId);

    //   if (error) throw error;

    //   setProducts(prev => prev.filter(product => product.id !== productId));
    //   alert('Product deleted successfully!');
    // } catch (error) {
    //   console.error('Error deleting product:', error);
    //   alert('Error deleting product');
    // }
  };

  // Mock stats for dashboard
  const stats = [
    { icon: Package, value: products.length, label: 'Total Products', color: 'bg-blue-100 text-blue-600' },
    { icon: Eye, value: '1.2K', label: 'Product Views', color: 'bg-green-100 text-green-600' },
    { icon: ShoppingBag, value: '45', label: 'Total Orders', color: 'bg-purple-100 text-purple-600' },
    { icon: DollarSign, value: '$2,847', label: 'Total Revenue', color: 'bg-amber-100 text-amber-600' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading seller portal...</p>
        </div>
      </div>
    );
  }

  // if (!sellerProfile) {
  //   return (
  //     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-8 py-6 rounded-lg max-w-md">
  //           <Package className="h-12 w-12 mx-auto mb-4" />
  //           <h2 className="text-xl font-bold mb-2">Vendor Access Required</h2>
  //           <p className="mb-4">Your vendor application is either pending approval or you haven't applied yet.</p>
  //           <button 
  //             onClick={() => window.location.href = '/vendor-registration'}
  //             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
  //           >
  //             Apply as Vendor
  //           </button>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <ShoppingBag className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Seller Portal</h1>
                {/* <p className="text-gray-500">Welcome back, {sellerProfile.business_name}</p> */}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                Verified Vendor
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('products')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'products'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Package className="h-5 w-5 mr-2" />
                Products ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'analytics'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'settings'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Settings className="h-5 w-5 mr-2" />
                Store Settings
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'products' && (
              <ProductsTab 
                products={products}
                onAddProduct={() => setShowAddProduct(true)}
                onEditProduct={setEditingProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            )}

            {activeTab === 'analytics' && <AnalyticsTab sellerProfile={sellerProfile} />}
            {activeTab === 'settings' && <SettingsTab sellerProfile={sellerProfile} />}
          </div>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {(showAddProduct || editingProduct) && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => {
            setShowAddProduct(false);
            setEditingProduct(null);
          }}
          onSave={() => {
            setShowAddProduct(false);
            setEditingProduct(null);
            fetchSellerData(); // Refresh products list
          }}
          // sellerId={sellerProfile.user_id}
        />
      )}
    </div>
  );
};

// Products Tab Component
const ProductsTab = ({ products, onAddProduct, onEditProduct, onDeleteProduct }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Your Products</h2>
        <button
          onClick={onAddProduct}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <Package className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No products</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding your first product.</p>
          <button
            onClick={onAddProduct}
            className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-t-lg">
                {product.image_url ? (
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                    <Package className="h-12 w-12 text-gray-400" />
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-gray-900">${product.price}</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    product.stock_quantity > 0 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : 'Out of stock'}
                  </span>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => onEditProduct(product)}
                    className="flex-1 flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                  <button
                    onClick={() => onDeleteProduct(product.id)}
                    className="flex items-center justify-center px-3 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Analytics Tab Component
const AnalyticsTab = ({ sellerProfile }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Sales Analytics</h2>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Analytics Coming Soon</h3>
        <p className="text-blue-700">
          We're working on detailed analytics for your store performance, sales trends, and customer insights.
        </p>
      </div>
    </div>
  );
};

// Settings Tab Component
const SettingsTab = ({ sellerProfile }) => {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Store Settings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Business Information</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Business Name</label>
              {/* <p className="text-gray-900">{sellerProfile.business_name}</p> */}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Contact Person</label>
              <p className="text-gray-900">{sellerProfile.full_name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <p className="text-gray-900">{sellerProfile.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Phone</label>
              <p className="text-gray-900">{sellerProfile.phone}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Store Status</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Store Status</span>
              <span className="bg-green-100 text-green-800 text-sm font-medium px-2 py-1 rounded">
                Active
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Approval Date</span>
              <span className="text-gray-900">
                {sellerProfile.reviewed_at ? new Date(sellerProfile.reviewed_at).toLocaleDateString() : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Business Type</span>
              <span className="text-gray-900">{sellerProfile.business_type}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerPortal;