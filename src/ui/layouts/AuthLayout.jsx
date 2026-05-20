import { Navigate, Outlet } from 'react-router-dom';
import Loader from '../components/Loader';
import { useAppSelector } from '../../states/hooks';
import { selectAuthState } from '../../states/auth/authSlice';

const AuthLayout = () => {
  const authState = useAppSelector(selectAuthState);

  if (authState.initializing) {
    return <Loader variant="fullscreen" message="Memuat akun..." />;
  }

  if (authState.user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
