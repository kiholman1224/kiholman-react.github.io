import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
import StatusMessage from "./StatusMessage.jsx";

// Wraps every page except Home. Signed-out visitors are sent to Home with a
// note explaining why, and are returned to the page they wanted after login.
export default function ProtectedRoute() {
  const { user, authReady } = useAuth();
  const location = useLocation();

  if (!authReady) {
    return <StatusMessage type="loading" message="Checking sign-in…" />;
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{ from: location.pathname, notice: "Please log in to view that page." }}
      />
    );
  }

  return <Outlet />;
}
