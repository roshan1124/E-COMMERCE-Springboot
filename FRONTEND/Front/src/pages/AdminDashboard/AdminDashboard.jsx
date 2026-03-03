import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/authContext';
import { getAllProducts } from '../../api/productApi';
import { getAllOrders } from '../../api/orderApi';
import { getAllUsers } from '../../api/adminApi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [products, orders, users] = await Promise.all([
        getAllProducts(),
        getAllOrders(),
        getAllUsers()
      ]);
      
      setStats({
        products: products.length,
        orders: orders.length,
        users: users.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p className="welcome-text">Welcome back, {user?.name || user?.username}!</p>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card blue">
            <h3>Total Products</h3>
            {loading ? (
              <p className="stat-number">...</p>
            ) : (
              <p className="stat-number">{stats.products}</p>
            )}
          </div>
          
          <div className="stat-card green">
            <h3>Total Orders</h3>
            {loading ? (
              <p className="stat-number">...</p>
            ) : (
              <p className="stat-number">{stats.orders}</p>
            )}
          </div>
          
          <div className="stat-card purple">
            <h3>Total Users</h3>
            {loading ? (
              <p className="stat-number">...</p>
            ) : (
              <p className="stat-number">{stats.users}</p>
            )}
          </div>
        </div>

        <div className="actions-section">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button 
              className="action-btn primary"
              onClick={() => navigate('/admin/products')}
            >
              <span>📦</span> Manage Products
            </button>
            
            <button 
              className="action-btn success"
              onClick={() => navigate('/admin/orders')}
            >
              <span>📋</span> Manage Orders
            </button>
            
            <button 
              className="action-btn info"
              onClick={() => navigate('/admin/users')}
            >
              <span>👥</span> Manage Users
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;