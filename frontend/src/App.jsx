import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import ProductList from './pages/inventory/ProductList';
import POS from './pages/billing/POS';
import CustomerList from './pages/customers/CustomerList';
import StaffList from './pages/staff/StaffList';
import { useAuth } from './context/AuthContext';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ProductList />} />
        <Route path="pos" element={<POS />} />
        <Route path="customers" element={<CustomerList />} />
        <Route path="staff" element={<StaffList />} />
      </Route>
    </Routes>
  );
}

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default App;
