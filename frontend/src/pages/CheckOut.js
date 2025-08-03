import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const handleConfirm = async () => {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder = {
      items: cartItems,
      total: parseFloat(total.toFixed(2)),
      status: 'Processing',
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toDateString(),
    };

    try {
      // ✅ Send order to backend
      await axios.post('http://localhost:5000/api/orders', newOrder);

      // ✅ Save to localStorage (optional, for frontend tracking)
      const localOrders = JSON.parse(localStorage.getItem('orders')) || [];
      localStorage.setItem('orders', JSON.stringify([...localOrders, { ...newOrder, id: localOrders.length + 1 }]));

      // ✅ Clear cart and redirect
      clearCart();
      navigate('/confirmation');
    } catch (error) {
      console.error('Failed to submit order:', error);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <button
      className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      onClick={handleConfirm}
    >
      Confirm Order
    </button>
  );
};

export default Checkout;
