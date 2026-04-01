import { useMemo } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { DashboardProvider } from '../context/DashboardContext';
import DashboardShell from '../dashboard/DashboardShell';
import CustomerDashboard from '../dashboard/customer/CustomerDashboard';

function DashboardPage() {
  const { role } = useParams();
  const location = useLocation();

  const safeRole = useMemo(() => {
    if (role === 'customer' || role === 'retailer' || role === 'wholesaler') {
      return role;
    }
    return null;
  }, [role]);

  if (!safeRole) {
    return <Navigate to="/login" replace />;
  }

  if (safeRole === 'customer') {
    return <CustomerDashboard />;
  }

  return (
    <DashboardProvider role={safeRole} key={`${safeRole}-${location.key}`}>
      <DashboardShell />
    </DashboardProvider>
  );
}

export default DashboardPage;
