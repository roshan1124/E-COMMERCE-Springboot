import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>E-Commerce</h3>
          <p>Your one-stop shop for everything</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/orders">Orders</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: roshanvadapalli@gmail.com</p>
          <p>Phone: +91 9182049173</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} E-Commerce Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;