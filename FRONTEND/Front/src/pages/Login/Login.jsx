import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../app/authContext";
import { login as apiLogin } from "../../api/authApi";
import "./Login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiLogin({
        email: formData.email,
        password: formData.password
      });
      
      // Check what's in the response
      console.log("Login response:", response.data);
      
      // Get ALL data from response - add id if available
      const { token, id, username, role } = response.data;
      
      // If id is not in response, you might need to get it from user object
      // For now, pass whatever is available
      login({ 
        id: id || null,  // Use id if available, otherwise null
        username: username || formData.email, 
        role: role || "USER" 
      }, token);
      
      if (role === 'ADMIN') {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;