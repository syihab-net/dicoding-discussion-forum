import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../states/hooks';
import { logout } from '../../states/auth/authSlice';
import Avatar from './Avatar';
import Button from './Button';

const Navbar = ({ user }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link className="navbar-logo" to="/">
          Dicoding Forum
        </Link>
      </div>
      <div className="navbar-right">
        <div className="navbar-user">
          <Avatar name={user?.name} src={user?.avatar} size={36} />
          <div>
            <p className="navbar-username">{user?.name}</p>
            <p className="navbar-email">{user?.email}</p>
          </div>
        </div>
        <Button variant="ghost" onClick={handleLogout}>
          Keluar
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
