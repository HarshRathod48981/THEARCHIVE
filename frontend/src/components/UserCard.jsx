import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getApiBaseUrl } from '../utils/auth';

const UserCard = ({ user, onSelect }) => {
  const resolveUrl = (value) => {
    if (!value) {
      return '';
    }

    if (value.startsWith('http://') || value.startsWith('https://')) {
      return value;
    }

    if (value.startsWith('/')) {
      return `${getApiBaseUrl()}${value}`;
    }

    return value;
  };

  const cardContent = (
      <motion.div
        className="glass-panel"
        whileHover={{ y: -5, boxShadow: 'var(--shadow-hover)' }}
        style={cardStyle}
      >
        <div style={imageGridStyle}>
          {user.previewImages && user.previewImages.length > 0 ? user.previewImages.map((src, i) => (
            <div key={i} style={{ ...imageBoxStyle, backgroundImage: `url(${resolveUrl(src)})` }} />
          )) : (
            <div style={{...imageBoxStyle, background: '#eee', gridColumn: 'span 2', gridRow: 'span 2'}} />
          )}
        </div>
        <div style={infoStyle}>
          <h3 style={titleStyle}>{user.name}</h3>
          <p style={subtitleStyle}>@{user.username}</p>
        </div>
      </motion.div>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={() => onSelect(user.username)} style={buttonResetStyle}>
        {cardContent}
      </button>
    );
  }

  return <Link to={`/profile/${user.username}`}>{cardContent}</Link>;
};

const cardStyle = {
  display: 'flex',
  flexDirection: 'column',
  padding: '1rem',
  cursor: 'pointer',
  height: '100%',
};

const imageGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gridTemplateRows: '100px 100px',
  gap: '0.5rem',
  marginBottom: '1rem',
  borderRadius: '12px',
  overflow: 'hidden',
};

const imageBoxStyle = {
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundColor: '#eaeaea',
};

const infoStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.2rem',
};

const titleStyle = {
  fontSize: '1.2rem',
  margin: 0,
};

const subtitleStyle = {
  fontSize: '0.85rem',
  color: '#666',
  margin: 0,
};

const buttonResetStyle = {
  background: 'none',
  border: 'none',
  padding: 0,
  margin: 0,
  textAlign: 'left',
  cursor: 'pointer',
};

export default UserCard;
