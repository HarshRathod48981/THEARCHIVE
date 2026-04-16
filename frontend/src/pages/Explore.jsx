import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import UserCard from '../components/UserCard';
import ProfileHeader from '../components/ProfileHeader';
import BoardCard from '../components/BoardCard';
import { getApiBaseUrl } from '../utils/auth';

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedUsername = searchParams.get('user') || '';

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedBoards, setSelectedBoards] = useState([]);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${getApiBaseUrl()}/api/users/discover`);
        if (!response.ok) {
          throw new Error('Unable to load users');
        }

        const data = await response.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (_error) {
        setError('Could not load profiles right now.');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  useEffect(() => {
    if (!selectedUsername) {
      setSelectedProfile(null);
      setSelectedBoards([]);
      setProfileError('');
      return;
    }

    const loadSelectedProfile = async () => {
      setProfileLoading(true);
      setProfileError('');

      try {
        const response = await fetch(`${getApiBaseUrl()}/api/users/${encodeURIComponent(selectedUsername)}`);
        let data = {};

        try {
          data = await response.json();
        } catch (_parseError) {
          data = {};
        }

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load user profile');
        }

        setSelectedProfile(data.profile || null);
        setSelectedBoards(Array.isArray(data.boards) ? data.boards : []);
      } catch (requestError) {
        setSelectedProfile(null);
        setSelectedBoards([]);
        setProfileError(requestError.message || 'Unable to load user profile');
      } finally {
        setProfileLoading(false);
      }
    };

    loadSelectedProfile();
  }, [selectedUsername]);

  const handleSelectUser = (username) => {
    setSearchParams({ user: username });
  };

  const handleBackToExplore = () => {
    setSearchParams({});
  };

  const normalizedBoards = selectedBoards.map((board) => ({
    id: board._id,
    name: board.title,
    itemsCount: board.itemsCount || 0,
    previewImages: [],
  }));

  if (selectedUsername) {
    return (
      <div className="page-container">
        <div style={selectedHeaderStyle}>
          <button type="button" className="btn btn-secondary" onClick={handleBackToExplore}>← Back to Explore</button>
        </div>

        {profileLoading ? <p>Loading profile...</p> : null}
        {profileError ? <p style={errorStyle}>{profileError}</p> : null}

        {selectedProfile ? (
          <>
            <ProfileHeader
              user={{
                username: selectedProfile.username,
                name: selectedProfile.username,
                bio: selectedProfile.bio,
                avatar: selectedProfile.avatar,
                boardsCount: selectedProfile.boardsCount || 0,
                itemsCount: selectedProfile.itemsCount || 0,
              }}
            />

            <h3 style={sectionTitleStyle}>Boards</h3>
            <motion.div className="grid-masonry" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {normalizedBoards.map((board) => (
                <BoardCard key={board.id} board={board} />
              ))}
            </motion.div>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <div className="page-container">
      <div style={headerStyle}>
        <h1>Explore User Profiles</h1>
        <p style={{ color: '#666', marginTop: '0.5rem' }}>Discover interesting boards from other curators.</p>
      </div>

      {loading ? <p>Loading profiles...</p> : null}
      {error ? <p style={errorStyle}>{error}</p> : null}
      {!loading && !error && users.length === 0 ? <p style={{ color: '#666' }}>No users found yet.</p> : null}

      <motion.div 
        className="grid-masonry"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {users.map((user) => (
          <UserCard key={user.id} user={user} onSelect={handleSelectUser} />
        ))}
      </motion.div>
    </div>
  );
};

const headerStyle = {
  marginBottom: '3rem',
  textAlign: 'center',
};

const errorStyle = {
  color: '#b42318',
  marginBottom: '1rem',
};

const selectedHeaderStyle = {
  marginBottom: '1rem',
};

const sectionTitleStyle = {
  marginBottom: '2rem',
  fontSize: '1.5rem',
  borderBottom: '2px solid #eaeaea',
  paddingBottom: '0.5rem',
  display: 'inline-block',
};

export default Explore;
