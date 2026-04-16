import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProfileHeader from '../components/ProfileHeader';
import BoardCard from '../components/BoardCard';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import AddBoardModal from '../components/AddBoardModal';
import { authHeader, getApiBaseUrl, getAuth } from '../utils/auth';

const Profile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isBoardModalOpen, setBoardModalOpen] = useState(false);
  const [creatingBoard, setCreatingBoard] = useState(false);
  const auth = getAuth();

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${getApiBaseUrl()}/api/users/${encodeURIComponent(username || '')}`);
        let data = {};

        try {
          data = await response.json();
        } catch (_parseError) {
          data = {};
        }

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load profile');
        }

        if (!isMounted) {
          return;
        }

        setProfile(data.profile || null);
        setBoards(Array.isArray(data.boards) ? data.boards : []);
      } catch (requestError) {
        if (!isMounted) {
          return;
        }
        setError(requestError.message || 'Unable to load profile');
        setProfile(null);
        setBoards([]);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [username]);

  const user = useMemo(() => {
    if (!profile) {
      return null;
    }

    return {
      username: profile.username,
      name: profile.username,
      bio: profile.bio,
      avatar: profile.avatar,
      boardsCount: profile.boardsCount || 0,
      itemsCount: profile.itemsCount || 0,
    };
  }, [profile]);

  const isOwnProfile = useMemo(() => {
    if (!profile?.username || !auth?.username) {
      return false;
    }
    return profile.username.toLowerCase() === auth.username.toLowerCase();
  }, [profile?.username, auth?.username]);

  const userBoards = useMemo(() => {
    return boards.map((board) => ({
      id: board._id,
      name: board.title,
      itemsCount: board.itemsCount || 0,
      previewImages: Array.isArray(board.previewImages) ? board.previewImages : [],
    }));
  }, [boards]);

  const handleCreateBoard = async (boardName) => {
    setCreatingBoard(true);
    setError('');

    try {
      const response = await fetch(`${getApiBaseUrl()}/api/boards`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeader(),
        },
        body: JSON.stringify({ title: boardName, description: '' }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_parseError) {
        data = {};
      }

      if (!response.ok) {
        throw new Error(data.message || 'Unable to create board');
      }

      setBoards((previous) => ([data, ...previous]));
      setBoardModalOpen(false);
    } catch (requestError) {
      setError(requestError.message || 'Unable to create board');
    } finally {
      setCreatingBoard(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="page-container">
        <h2 style={{ marginBottom: '0.75rem' }}>Profile unavailable</h2>
        <p style={{ color: '#666' }}>{error || 'User not found'}</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <ProfileHeader user={user} />

      <div style={sectionHeaderStyle}>
        <h3 style={sectionTitle}>Boards</h3>
        {isOwnProfile ? (
          <button className="btn btn-primary" onClick={() => setBoardModalOpen(true)}>
            <Plus size={16} /> New Board
          </button>
        ) : null}
      </div>
      <motion.div 
        className="grid-masonry"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {userBoards.map((board) => (
          <BoardCard key={board.id} board={board} />
        ))}
      </motion.div>

      <AddBoardModal
        isOpen={isBoardModalOpen}
        onClose={() => setBoardModalOpen(false)}
        onCreate={handleCreateBoard}
        creating={creatingBoard}
      />
    </div>
  );
};

const sectionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
};

const sectionTitle = {
  marginBottom: 0,
  fontSize: '1.5rem',
  borderBottom: '2px solid #eaeaea',
  paddingBottom: '0.5rem',
  display: 'inline-block',
};

export default Profile;
