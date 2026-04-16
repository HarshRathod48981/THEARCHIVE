import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getApiBaseUrl, saveAuth } from '../utils/auth';

const Signup = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${getApiBaseUrl()}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_parseError) {
        data = {};
      }

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      saveAuth(data);
      navigate(data?.username ? `/profile/${data.username}` : '/explore');
    } catch (requestError) {
      if (requestError instanceof TypeError) {
        setError('Cannot reach server. Make sure backend is running on http://localhost:5001.');
        return;
      }
      setError(requestError.message || 'Unable to create account. Please try again.');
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
        <h2 style={titleStyle}>Create Account</h2>
        <p style={subtitleStyle}>Start curating your personal Archive.</p>

        <form onSubmit={handleSignup} style={formStyle}>
          <input
            type="text"
            className="input-field"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
          <input
            type="email"
            className="input-field"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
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
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={footerTextStyle}>
          Already have an account? <Link to="/login" style={{ color: 'var(--text)', fontWeight: 600 }}>Log in</Link>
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

export default Signup;
