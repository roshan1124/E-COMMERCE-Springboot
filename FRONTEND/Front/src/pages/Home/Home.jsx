import React, { useState, useEffect } from 'react';
import { getAllProducts } from '../../api/productApi';
import { addToCart } from '../../api/cartApi';
import ProductCard from '../../Components/ProductCard/ProductCard';
import { useAuth } from '../../app/authContext';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartMessage, setCartMessage] = useState({ text: '', type: '' });
  const { user } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts(); // Changed from response.data to data
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products. Please try again later.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      setCartMessage({ text: 'Please login to add items to cart', type: 'error' });
      setTimeout(() => setCartMessage({ text: '', type: '' }), 3000);
      return;
    }

    try {
      await addToCart(product.id, 1);
      setCartMessage({ text: `${product.name} added to cart!`, type: 'success' });
      setTimeout(() => setCartMessage({ text: '', type: '' }), 3000);
    } catch (err) {
      setCartMessage({ text: 'Failed to add item to cart', type: 'error' });
      console.error('Error adding to cart:', err);
      setTimeout(() => setCartMessage({ text: '', type: '' }), 3000);
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="home-container">
      {cartMessage.text && (
        <div className={`cart-message ${cartMessage.type}`}>
          {cartMessage.text}
        </div>
      )}
      
      <h1 className="page-title">Our Products</h1>
      {products.length === 0 ? (
        <p className="no-products">No products available.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;