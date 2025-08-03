import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState('');
  const [priceFilter, setPriceFilter] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error('Error fetching products:', err));
  }, []);

  const filteredProducts = products
  .filter((p) =>
    priceFilter === 0
      ? true
      : priceFilter > 350
      ? p.price > 350
      : p.price <= priceFilter
  )
  .sort((a, b) => {
    if (sortOrder === 'low') return a.price - b.price;
    if (sortOrder === 'high') return b.price - a.price;
    return 0;
  });


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6 items-center">
        <select
          className="border rounded p-2"
          onChange={(e) => setSortOrder(e.target.value)}
          defaultValue=""
        >
          <option value="" disabled>Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        <select
          className="border rounded p-2"
          onChange={(e) => setPriceFilter(Number(e.target.value))}
          defaultValue={0}
        >
          <option value={0}>All Prices</option>
          <option value={100}>Below ₹100</option>
          <option value={200}>Below ₹200</option>
          <option value={300}>Below ₹300</option>
         
        </select>
      </div>

      {/* Product Grid */}
      <div className="flex flex-wrap gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p>No products match the selected filters.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
