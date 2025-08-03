import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const [reviews, setReviews] = useState(product.reviews || []);
  const [form, setForm] = useState({ user: '', rating: '', comment: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.user || !form.rating || !form.comment) return;

    const newReview = {
      user: form.user,
      rating: parseInt(form.rating),
      comment: form.comment,
    };

    setReviews([...reviews, newReview]);
    setForm({ user: '', rating: '', comment: '' });
  };

  return (
    <div className="w-64 border rounded-xl shadow hover:shadow-md transition p-4 bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded-md mb-4"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600 mb-2">{product.description}</p>
      <p className="text-xl font-bold text-green-600">₹{product.price}</p>
      <button
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

      {/* Reviews Section */}
      <div className="mt-4">
        <h3 className="font-semibold text-sm mb-2">Reviews:</h3>
        {reviews.length > 0 ? (
          reviews.map((rev, index) => (
            <div key={index} className="text-sm text-gray-700 border-t pt-2 mt-2">
              ⭐ {rev.rating}/5 — {rev.comment}
              <br />
              <span className="text-xs text-gray-500">— {rev.user}</span>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No reviews yet.</p>
        )}

        {/* Review Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-2">
          <input
            type="text"
            name="user"
            placeholder="Your name"
            value={form.user}
            onChange={handleChange}
            className="w-full border rounded px-2 py-1 text-sm"
          />
          <input
            type="number"
            name="rating"
            placeholder="Rating (1-5)"
            min="1"
            max="5"
            value={form.rating}
            onChange={handleChange}
            className="w-full border rounded px-2 py-1 text-sm"
          />
          <textarea
            name="comment"
            placeholder="Write a comment..."
            value={form.comment}
            onChange={handleChange}
            className="w-full border rounded px-2 py-1 text-sm"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-2 py-1 rounded text-sm hover:bg-indigo-700"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductCard;
