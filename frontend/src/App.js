import { useEffect, useState, createContext, useContext, useCallback, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate, useLocation, Link, Navigate } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";

// Pages
import HomePage from "./pages/HomePage";
import SupplierDirectory from "./pages/SupplierDirectory";
import SupplierProfile from "./pages/SupplierProfile";
import CategoryPage from "./pages/CategoryPage";
import RFQPage from "./pages/RFQPage";
import RFQDetailPage from "./pages/RFQDetailPage";
import CreateRFQPage from "./pages/CreateRFQPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PricingPage from "./pages/PricingPage";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import SearchResultsPage from "./pages/SearchResultsPage";

// Dashboard Pages
import BuyerDashboard from "./pages/dashboards/BuyerDashboard";
import SupplierDashboard from "./pages/dashboards/SupplierDashboard";
import AdminDashboard from "./pages/dashboards/AdminDashboard";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Auth Context
const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem("token"));

  const checkAuth = useCallback(async () => {
    // CRITICAL: If returning from OAuth callback, skip the /me check.
    // AuthCallback will exchange the session_id and establish the session first.
    if (window.location.hash?.includes('session_id=')) {
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`${API}/auth/me`, {
        withCredentials: true,
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setUser(response.data);
    } catch (error) {
      setUser(null);
      localStorage.removeItem("token");
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    const response = await axios.post(`${API}/auth/login`, { email, password });
    const { token: newToken, user: userData } = response.data;
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(userData);
    return userData;
  };

  const register = async (name, email, password, role) => {
    const response = await axios.post(`${API}/auth/register`, { name, email, password, role });
    const { token: newToken, user: userData } = response.data;
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try {
      await axios.post(`${API}/auth/logout`, {}, { withCredentials: true });
    } catch (error) {
      console.error("Logout error:", error);
    }
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const loginWithGoogle = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + '/dashboard';
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const value = {
    user,
    setUser,
    loading,
    token,
    login,
    register,
    logout,
    loginWithGoogle,
    checkAuth,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Auth Callback Component
const AuthCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  const hasProcessed = useRef(false);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const processSession = async () => {
      const hash = location.hash;
      const sessionIdMatch = hash.match(/session_id=([^&]+)/);
      
      if (sessionIdMatch) {
        const sessionId = sessionIdMatch[1];
        try {
          const response = await axios.post(`${API}/auth/session`, 
            { session_id: sessionId },
            { withCredentials: true }
          );
          setUser(response.data);
          toast.success("Welcome back!");
          navigate('/dashboard', { replace: true, state: { user: response.data } });
        } catch (error) {
          console.error("Session processing error:", error);
          toast.error("Authentication failed. Please try again.");
          navigate('/login', { replace: true });
        }
      }
    };

    processSession();
  }, [location, navigate, setUser]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Authenticating...</p>
      </div>
    </div>
  );
};

// Protected Route
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Dashboard Redirect
const DashboardRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    case 'supplier':
      return <Navigate to="/supplier/dashboard" replace />;
    default:
      return <Navigate to="/buyer/dashboard" replace />;
  }
};

// App Router
function AppRouter() {
  const location = useLocation();

  // Check URL fragment for session_id synchronously
  if (location.hash?.includes('session_id=')) {
    return <AuthCallback />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<><Navbar /><HomePage /><Footer /></>} />
      <Route path="/suppliers" element={<><Navbar /><SupplierDirectory /><Footer /></>} />
      <Route path="/suppliers/:companyId" element={<><Navbar /><SupplierProfile /><Footer /></>} />
      <Route path="/categories" element={<><Navbar /><CategoryPage /><Footer /></>} />
      <Route path="/categories/:categoryId" element={<><Navbar /><SupplierDirectory /><Footer /></>} />
      <Route path="/rfqs" element={<><Navbar /><RFQPage /><Footer /></>} />
      <Route path="/rfqs/:rfqId" element={<><Navbar /><RFQDetailPage /><Footer /></>} />
      <Route path="/search" element={<><Navbar /><SearchResultsPage /><Footer /></>} />
      <Route path="/pricing" element={<><Navbar /><PricingPage /><Footer /></>} />
      <Route path="/login" element={<><Navbar /><LoginPage /><Footer /></>} />
      <Route path="/register" element={<><Navbar /><RegisterPage /><Footer /></>} />
      <Route path="/payment/success" element={<><Navbar /><PaymentSuccessPage /><Footer /></>} />

      {/* Protected Routes */}
      <Route path="/dashboard" element={<DashboardRedirect />} />
      
      <Route path="/create-rfq" element={
        <ProtectedRoute>
          <Navbar />
          <CreateRFQPage />
          <Footer />
        </ProtectedRoute>
      } />

      <Route path="/buyer/dashboard" element={
        <ProtectedRoute allowedRoles={['buyer', 'admin']}>
          <Navbar />
          <BuyerDashboard />
          <Footer />
        </ProtectedRoute>
      } />

      <Route path="/supplier/dashboard" element={
        <ProtectedRoute allowedRoles={['supplier', 'admin']}>
          <Navbar />
          <SupplierDashboard />
          <Footer />
        </ProtectedRoute>
      } />

      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Navbar />
          <AdminDashboard />
          <Footer />
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <div className="App min-h-screen bg-background">
      <AuthProvider>
        <BrowserRouter>
          <AppRouter />
          <Toaster position="top-right" richColors />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
export { API, BACKEND_URL };
