import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Local Store</h1>
      <div className="space-x-4">
        {user ? (
          <>
            <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/cart" className="text-gray-700 hover:text-blue-600">Cart</Link>
            <Link to="/orders" className="text-gray-700 hover:text-blue-600">Orders</Link>
            <Link to="/contact" className="hover:text-blue-600">Contact</Link>
            <button onClick={logout} className="text-red-600 hover:underline">Logout</button>
          </>
        ) : (
          <>
            <Link to="/register" className="text-gray-700 hover:text-blue-600">Register</Link>
            <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
