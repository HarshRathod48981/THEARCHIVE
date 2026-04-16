import React from 'react';

const ProfileHeader = ({ user }) => {
  return (
    <div style={headerContainer}>
      <div style={avatarStyle}>
        {user.avatar ? (
          <img src={user.avatar} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={initialStyle}>{user.name?.charAt(0) || 'U'}</span>
        )}
      </div>
      <h2 style={nameStyle}>{user.name}</h2>
      <p style={usernameStyle}>@{user.username}</p>
      
      <div style={bioStyle}>
        {user.bio || 'Curating the best of the internet.'}
      </div>
      
      <div style={statsStyle}>
        <div style={statItem}>
          <strong>{user.boardsCount || 0}</strong> Boards
        </div>
        <div style={statItem}>
          <strong>{user.itemsCount || 0}</strong> Items
        </div>
      </div>
    </div>
  );
};

const headerContainer = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  padding: '3rem 1rem',
  marginBottom: '2rem',
};

const avatarStyle = {
  width: '120px',
  height: '120px',
  borderRadius: '60px',
  backgroundColor: '#ddd',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '1.5rem',
  border: '4px solid white',
  boxShadow: 'var(--shadow)',
};

const initialStyle = {
  fontSize: '3rem',
  fontWeight: '600',
  color: '#888',
};

const nameStyle = {
  fontSize: '2rem',
  marginBottom: '0.2rem',
};

const usernameStyle = {
  color: '#888',
  fontSize: '1rem',
  marginBottom: '1rem',
};

const bioStyle = {
  fontSize: '1.1rem',
  color: '#555',
  maxWidth: '400px',
  marginBottom: '2rem',
};

const statsStyle = {
  display: 'flex',
  gap: '2rem',
};

const statItem = {
  color: '#666',
  fontSize: '0.95rem',
};

export default ProfileHeader;
