import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Loader from '../components/Loader';
import Navbar from '../components/Navbar';
import { useAppSelector } from '../../states/hooks';
import { selectAuthState } from '../../states/auth/authSlice';

const ProtectedLayout = () => {
  const location = useLocation();
  const authState = useAppSelector(selectAuthState);

  if (authState.initializing) {
    return <Loader variant="fullscreen" message="Menyiapkan beranda..." />;
  }

  if (!authState.user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return (
    <div className="app-wrapper">
      <Navbar user={authState.user} />
      <main className="app-content">
        <div className="app-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default ProtectedLayout;
