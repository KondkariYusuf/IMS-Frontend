import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const from = location.state?.from?.pathname;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result) {
      if (from) {
        navigate(from, { replace: true });
      } else {
        const paths = {
          [ROLES.ADMIN]: '/admin',
          [ROLES.TEACHER]: '/teacher',
          [ROLES.STUDENT]: '/student',
        };
        navigate(paths[result.role] || '/');
      }
    } else {
      alert('Login failed');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--color-bg)',
      padding: 'var(--space-xl)'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        backgroundColor: 'var(--color-surface)',
        border: 'var(--border)',
        boxShadow: 'var(--shadow-offset)',
        padding: 'var(--space-2xl)'
      }}>
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-black)', marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
          IMS Login
        </h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button variant="primary" type="submit" fullWidth style={{ marginTop: 'var(--space-sm)' }}>
            Sign In
          </Button>
        </form>
        <div style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--text-sm)', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
        </div>
      </div>
    </div>
  );
}
