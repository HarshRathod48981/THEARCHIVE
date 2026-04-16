import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const AddBoardModal = ({ isOpen, onClose, onCreate, creating = false }) => {
  const [boardName, setBoardName] = useState('');
  const [error, setError] = useState('');

  const handleClose = () => {
    if (creating) {
      return;
    }
    setBoardName('');
    setError('');
    onClose();
  };

  const handleCreate = async () => {
    if (!boardName.trim()) {
      setError('Board name is required.');
      return;
    }

    setError('');
    if (onCreate) {
      await onCreate(boardName.trim());
    }
    setBoardName('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={overlayStyle}
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="glass-panel"
            style={modalStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={headerStyle}>
              <h3>Create New Board</h3>
              <button style={closeBtnStyle} onClick={handleClose}><X size={20} /></button>
            </div>
            <div style={bodyStyle}>
              <label style={labelStyle}>Board Name</label>
              <input type="text" className="input-field" placeholder="e.g. Jet Aircraft" value={boardName} onChange={(event) => setBoardName(event.target.value)} />
              {error ? <p style={errorStyle}>{error}</p> : null}
              <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleCreate} disabled={creating}>
                {creating ? 'Creating...' : 'Create Board'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.2)',
  backdropFilter: 'blur(4px)',
  zIndex: 2000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const modalStyle = {
  width: '100%',
  maxWidth: '400px',
  padding: '2rem',
  background: 'rgba(255, 255, 255, 0.85)',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '1.5rem',
};

const closeBtnStyle = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '0.2rem',
  display: 'flex',
  color: '#555',
};

const bodyStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const labelStyle = {
  fontSize: '0.9rem',
  fontWeight: 500,
  marginBottom: '0.5rem',
  color: '#444',
};

const errorStyle = {
  color: '#b42318',
  fontSize: '0.85rem',
  marginTop: '-0.25rem',
};

export default AddBoardModal;
