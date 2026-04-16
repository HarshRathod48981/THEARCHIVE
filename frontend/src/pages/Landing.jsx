import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Landing = () => {
  return (
    <div style={containerStyle}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={heroStyle}
      >
        <h1 style={titleStyle}>The Archive</h1>
        <p style={subtitleStyle}>Curate your world.<br/>Create boards for everything you love.</p>
        
        <div style={btnGroupStyle}>
          <Link to="/explore" className="btn btn-primary" style={btnLinkStyle}>Explore</Link>
          <Link to="/signup" className="btn btn-secondary" style={btnLinkStyle}>Sign Up</Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={previewStyle}
        className="glass-panel"
      >
        <div style={mockHeader}>
          <div style={dotsStyle}>
            <span style={{...dot, background: '#ff5f56'}}></span>
            <span style={{...dot, background: '#ffbd2e'}}></span>
            <span style={{...dot, background: '#27c93f'}}></span>
          </div>
        </div>
        <div className="grid-masonry" style={{ padding: '2rem' }}>
          <div style={{...mockCard, height: '200px'}}></div>
          <div style={{...mockCard, height: '140px'}}></div>
          <div style={{...mockCard, height: '240px'}}></div>
          <div style={{...mockCard, height: '180px'}}></div>
        </div>
      </motion.div>
    </div>
  );
};

const containerStyle = {
  minHeight: '80vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '4rem 2rem',
};

const heroStyle = {
  textAlign: 'center',
  maxWidth: '600px',
  marginBottom: '5rem',
};

const titleStyle = {
  fontSize: '4rem',
  fontWeight: '800',
  letterSpacing: '-0.04em',
  marginBottom: '1rem',
  background: 'linear-gradient(90deg, #111, #555)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const subtitleStyle = {
  fontSize: '1.2rem',
  color: '#666',
  marginBottom: '2.5rem',
  lineHeight: '1.6',
};

const btnGroupStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center',
};

const btnLinkStyle = {
  textDecoration: 'none',
  padding: '0.8rem 2rem',
  fontSize: '1.1rem',
};

const previewStyle = {
  width: '100%',
  maxWidth: '900px',
  height: '500px',
  borderRadius: '20px',
  overflow: 'hidden',
  background: 'rgba(255,255,255,0.4)',
};

const mockHeader = {
  height: '40px',
  borderBottom: '1px solid rgba(0,0,0,0.05)',
  display: 'flex',
  alignItems: 'center',
  padding: '0 1rem',
  background: 'rgba(255,255,255,0.6)',
};

const dotsStyle = {
  display: 'flex',
  gap: '6px',
};

const dot = {
  width: '12px',
  height: '12px',
  borderRadius: '50%',
};

const mockCard = {
  background: 'rgba(255,255,255,0.8)',
  borderRadius: '12px',
  boxShadow: 'var(--shadow)',
};

export default Landing;
