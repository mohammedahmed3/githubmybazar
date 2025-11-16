import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const CheckoutSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    if (!sessionId) {
      alert("No session found");
      navigate("/products");
      return;
    }

    const fetchSession = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-checkout-session?session_id=${sessionId}`, {
          headers: {
            "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_KEY}`,
          },
        });
        const data = await res.json();
        setSession(data);
      } catch (err) {
        console.error("Failed to fetch checkout session:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-700">Unable to load your order. Please contact support.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-xl text-center">
        <ShoppingBag className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Thank you for your purchase!</h1>
        <p className="text-gray-600 mb-6">We've received your payment. Order details:</p>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6 text-left">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
          <ul className="space-y-2">
            {session.line_items?.data.map((item) => (
              <li key={item.id} className="flex justify-between">
                <span>{item.description}</span>
                <span>{item.quantity} × ${(item.price.unit_amount / 100).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t mt-4 pt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span>${(session.amount_total / 100).toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={() => navigate("/products")}
          className="bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition-colors font-medium"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default CheckoutSuccess;
