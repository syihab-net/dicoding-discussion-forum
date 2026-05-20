import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../states/hooks';
import { loginUser, selectAuthState } from '../../states/auth/authSlice';
import Button from '../components/Button';
import InputField from '../components/InputField';

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const authState = useAppSelector(selectAuthState);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(loginUser(form));

    if (loginUser.fulfilled.match(result)) {
      const redirectTo = location.state?.from?.pathname || '/';
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <section className="auth-section">
      <h2>Selamat Datang</h2>
      <p className="auth-subtitle">Silahkan login untuk masuk ke forum</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <InputField
          id="email"
          label="Email"
          type="email"
          placeholder="kamu@contoh.com"
          value={form.email}
          onChange={handleChange('email')}
          required
        />
        <InputField
          id="password"
          label="Password"
          type="password"
          placeholder="********"
          value={form.password}
          onChange={handleChange('password')}
          required
        />
        {authState.error && authState.status === 'failed' && <p className="form-error">{authState.error}</p>}
        <Button type="submit" variant="primary" disabled={authState.status === 'loading'}>
          {authState.status === 'loading' ? 'Masuk...' : 'Masuk'}
        </Button>
      </form>
      <p className="auth-switch">
        Belum punya akun? <Link to="/register">Buat akun</Link>
      </p>
    </section>
  );
};

export default LoginPage;
