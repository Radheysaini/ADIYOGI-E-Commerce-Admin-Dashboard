import { Navigate } from "react-router-dom";
import { STORAGE_KEYS } from "../utils/storage";

export default function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.AUTH) === "true";

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}