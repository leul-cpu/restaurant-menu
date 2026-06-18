import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';

export default function Login({ onNavigateToCustomer }) {
  const { login, authError } = useDatabase();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div className="login-container">
      <div className="paper-card login-card">
        <div className="login-logo">🌱</div>
        <h2 className="login-title" style={{ fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>Staff Portal</h2>
        <p className="login-subtitle">Sign in to manage the menu & live availability</p>

        {authError && (
          <div className="error-banner">
            <strong>Error:</strong> {authError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@bistro.com"
              required
            />
          </div>

          <div className="form-group" style={{ textAlign: 'left' }}>
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem', justifyContent: 'center' }}>
            Log In
          </button>

          <button 
            type="button" 
            onClick={onNavigateToCustomer} 
            className="btn btn-secondary" 
            style={{ width: '100%', marginTop: '0.75rem', justifyContent: 'center' }}
          >
            ← Return to Customer Menu
          </button>
        </form>

        <div style={{ marginTop: '2.5rem', padding: '1rem', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-warm)', fontSize: '0.85rem', color: 'var(--text-sub)' }}>
          <p style={{ fontWeight: 700, color: 'var(--color-chocolate)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            Demo Credentials
          </p>
          <p>Email: <code>admin@bistro.com</code></p>
          <p>Password: <code>admin123</code></p>
        </div>
      </div>
    </div>
  );
}
