import { Navigate } from "react-router-dom";
import { useAuth } from "../../app/authContext"; // Change this line

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth(); // Use hook here

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;