import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface Props {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  console.log('🛡️ ProtectedRoute - Estado:', {
    isAuthenticated,
    isLoading,
    tieneToken: localStorage.getItem('token') ? 'SÍ' : 'NO',
    ruta: location.pathname
  });

  if (isLoading) {
    console.log('🛡️ ProtectedRoute - Mostrando loading...');
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3">Verificando autenticación...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log('🛡️ ProtectedRoute - NO autenticado, redirigiendo a /login');
    console.log('🛡️ Razón posible: user = null, isLoading =', isLoading);
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  console.log('🛡️ ProtectedRoute - AUTENTICADO, mostrando contenido');
  return <>{children}</>;
}