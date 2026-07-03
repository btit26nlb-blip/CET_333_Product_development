import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('adera_admin_token');

  if (!token) {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
}
