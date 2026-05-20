import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../states/hooks';
import { registerUser, selectAuthState } from '../../states/auth/authSlice';
import Button from '../components/Button';
import InputField from '../components/InputField';

const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector(selectAuthState);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage('');
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      setSuccessMessage('Akun berhasil dibuat! Login sekarang.');
      setForm({ name: '', email: '', password: '' });
    }
  };

  return (
    <section className="auth-section">
      <h2>Buat Akun</h2>
      <p className="auth-subtitle">Buat akun untuk masuk ke forum</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <InputField
          id="name"
          label="Nama"
          placeholder="Nama Lengkap"
          value={form.name}
          onChange={handleChange('name')}
          required
        />
        <InputField
          id="register-email"
          label="Email"
          type="email"
          placeholder="kamu@contoh.com"
          value={form.email}
          onChange={handleChange('email')}
          required
        />
        <InputField
          id="register-password"
          label="Password"
          type="password"
          placeholder="********"
          value={form.password}
          onChange={handleChange('password')}
          required
        />
        {authState.registerError && authState.registerStatus === 'failed' && (
          <p className="form-error">{authState.registerError}</p>
        )}
        {successMessage && <p className="form-success">{successMessage}</p>}
        <Button type="submit" variant="primary" disabled={authState.registerStatus === 'loading'}>
          {authState.registerStatus === 'loading' ? 'Mendaftar...' : 'Buat Akun'}
        </Button>
      </form>
      <p className="auth-switch">
        Sudah punya akun? <Link to="/login">Masuk</Link>
      </p>
    </section>
  );
};

export default RegisterPage;
