import React, { useEffect, useState } from 'react';

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem('orders')) || [];
    setOrders(storedOrders);
  }, []);

  const handleClearOrders = () => {
    localStorage.removeItem('orders');
    setOrders([]); // Clear the state too
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Order Tracking</h2>

      <button
        onClick={handleClearOrders}
        className="mb-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Clear All Orders
      </button>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="bg-white p-4 rounded shadow mb-4">
            <p><strong>Order ID:</strong> {order.id}</p>
            <p>
              <strong>Items:</strong>{" "}
              {order.items.length > 0
                ? order.items.map((item) => `${item.name} x ${item.quantity}`).join(", ")
                : "No items found"}
            </p>
            <p><strong>Total:</strong> ₹{order.total}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Estimated Delivery:</strong> {order.estimatedDelivery}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderTracking;
