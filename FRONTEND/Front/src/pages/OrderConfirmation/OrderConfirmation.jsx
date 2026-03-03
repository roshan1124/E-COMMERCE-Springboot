import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getOrderById } from "../../api/orderApi";
import { useAuth } from "../../app/authContext";
import "./OrderConfirmation.css";

const OrderConfirmation = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { orderId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchOrder();
  }, [user, navigate, orderId]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await getOrderById(orderId);
      setOrder(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch order details");
      console.error("Error fetching order:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) return <div className="loading">Loading order confirmation...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!order) return <div className="error">Order not found</div>;

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>
        
        <h1 className="confirmation-title">Order Confirmed!</h1>
        
        <p className="confirmation-message">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>

        <div className="order-info">
          <div className="info-row">
            <span>Order Number:</span>
            <strong>#{order.id}</strong>
          </div>
          <div className="info-row">
            <span>Order Date:</span>
            <strong>{formatDate(order.orderDate)}</strong>
          </div>
          <div className="info-row">
            <span>Total Amount:</span>
            <strong className="total-amount">${order.totalAmount.toFixed(2)}</strong>
          </div>
          <div className="info-row">
            <span>Payment Method:</span>
            <strong>{order.paymentMethod || "Cash on Delivery"}</strong>
          </div>
          <div className="info-row">
            <span>Order Status:</span>
            <strong className={`status-${order.status?.toLowerCase() || 'pending'}`}>
              {order.status || "Pending"}
            </strong>
          </div>
        </div>

        <div className="shipping-details">
          <h3>Shipping Address</h3>
          <p>{order.shippingAddress}</p>
          {order.phone && (
            <p className="phone">Phone: {order.phone}</p>
          )}
        </div>

        <div className="order-items">
          <h3>Order Items</h3>
          <table className="items-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.productName}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>{item.quantity}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="action-buttons">
          <Link to="/orders" className="view-orders-btn">
            View My Orders
          </Link>
          <Link to="/" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;