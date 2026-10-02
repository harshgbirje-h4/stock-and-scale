import { Navigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/lib/types';

export default function ProtectedRoute({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const { currentUser } = useApp();

  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== role) {
    const home: Record<UserRole, string> = {
      FARMER: '/farmer/dashboard',
      REVIEWER: '/reviewer/dashboard',
      BUYER: '/buyer/dashboard',
      ADMIN: '/admin/dashboard',
    };
    return <Navigate to={home[currentUser.role]} replace />;
  }
  return <>{children}</>;
}
