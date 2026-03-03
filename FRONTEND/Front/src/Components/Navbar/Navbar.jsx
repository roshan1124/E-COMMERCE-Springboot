import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/authContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Check if user has ADMIN role (handle both string and array formats)
  const isAdmin = user?.roles?.some?.(role => role.name === 'ADMIN' || role === 'ADMIN') || user?.role === 'ADMIN';

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">E-Shop</span>
        </Link>

        <div className="nav-search">
          <input 
            type="text" 
            placeholder="Search for products, brands and more" 
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>

        <div className="nav-links">
          {user ? (
            <>
              <span className="welcome-text">Hi, {user.name || user.username}</span>
              {isAdmin && (
                <Link to="/admin" className="nav-link admin-link">Admin Dashboard</Link>
              )}
              <Link to="/orders" className="nav-link">Orders</Link>
              <Link to="/cart" className="nav-link cart-link">
                🛒 Cart
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;