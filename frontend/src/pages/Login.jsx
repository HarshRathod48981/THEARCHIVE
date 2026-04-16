import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getApiBaseUrl, saveAuth } from '../utils/auth';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${getApiBaseUrl()}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_parseError) {
        data = {};
      }

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      saveAuth(data);
      navigate(data?.username ? `/profile/${data.username}` : '/explore');
    } catch (requestError) {
      if (requestError instanceof TypeError) {
        setError('Cannot reach server. Make sure backend is running on http://localhost:5001.');
        return;
      }
      setError(requestError.message || 'Unable to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel"
        style={cardStyle}
      >
        <h2 style={titleStyle}>Welcome back</h2>
        <p style={subtitleStyle}>Log in to your Archive to continue.</p>

        <form onSubmit={handleLogin} style={formStyle}>
          <input
            type="text"
            className="input-field"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
          <input
            type="password"
            className="input-field"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {error ? <p style={errorTextStyle}>{error}</p> : null}
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.8rem' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p style={footerTextStyle}>
          Don't have an account? <Link to="/signup" style={{ color: 'var(--text)', fontWeight: 600 }}>Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
};

const pageStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem',
};

const cardStyle = {
  width: '100%',
  maxWidth: '400px',
  padding: '3rem 2rem',
  textAlign: 'center',
};

const titleStyle = {
  fontSize: '1.8rem',
  marginBottom: '0.5rem',
};

const subtitleStyle = {
  color: '#666',
  marginBottom: '2rem',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const footerTextStyle = {
  marginTop: '2rem',
  fontSize: '0.9rem',
  color: '#666',
};

const errorTextStyle = {
  color: '#b42318',
  fontSize: '0.9rem',
  marginTop: '0.25rem',
  textAlign: 'left',
};

export default Login;
