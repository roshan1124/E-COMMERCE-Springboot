import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, updateCartItem, removeFromCart, clearCart } from '../../api/cartApi';
import { useAuth } from '../../app/authContext';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState({ cartItems: [], totalPrice: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user, navigate]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await getCart();
      
      // ADD THIS LINE TO SEE THE RESPONSE IN CONSOLE
      console.log("Cart API Response:", response.data);
      
      // Calculate total price from cart items
      const cartData = response.data;
      const total = cartData.cartItems?.reduce(
        (sum, item) => sum + (item.product.price * item.quantity), 0
      ) || 0;
      
      setCart({
        ...cartData,
        totalPrice: total
      });
      setError(null);
    } catch (err) {
      setError('Failed to fetch cart');
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      setUpdating(true);
      await updateCartItem(productId, newQuantity);
      await fetchCart();
    } catch (err) {
      setError('Failed to update quantity');
      console.error('Error updating cart:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      setUpdating(true);
      await removeFromCart(productId);
      await fetchCart();
    } catch (err) {
      setError('Failed to remove item');
      console.error('Error removing item:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your cart?')) return;
    
    try {
      setUpdating(true);
      await clearCart();
      await fetchCart();
    } catch (err) {
      setError('Failed to clear cart');
      console.error('Error clearing cart:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) return <div className="loading">Loading cart...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>
      
      {!cart.cartItems || cart.cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button 
            className="continue-shopping-btn"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.product.imageUrl || 'https://via.placeholder.com/100'} 
                  alt={item.product.name}
                  className="cart-item-image"
                />
                
                <div className="cart-item-details">
                  <h3>{item.product.name}</h3>
                  <p className="cart-item-price">₹{item.product.price}</p>
                </div>
                
                <div className="cart-item-quantity">
                  <button 
                    onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                    disabled={updating || item.quantity <= 1}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                    disabled={updating}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
                
                <div className="cart-item-total">
                  ₹{(item.product.price * item.quantity).toFixed(2)}
                </div>
                
                <button 
                  onClick={() => handleRemoveItem(item.product.id)}
                  disabled={updating}
                  className="remove-item-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{cart.totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>₹{cart.totalPrice.toFixed(2)}</span>
            </div>
            
            <div className="cart-actions">
              <button 
                onClick={handleClearCart}
                disabled={updating}
                className="clear-cart-btn"
              >
                Clear Cart
              </button>
              <button 
                onClick={handleCheckout}
                disabled={updating}
                className="checkout-btn"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;