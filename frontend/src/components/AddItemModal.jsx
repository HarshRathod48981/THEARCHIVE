import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Image as ImageIcon, Link as LinkIcon, Video, Layout } from 'lucide-react';

const AddItemModal = ({ isOpen, onClose, onSave, saving = false }) => {
  const [type, setType] = useState('note');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const types = [
    { id: 'note', icon: <FileText size={18}/>, label: 'Note' },
    { id: 'image', icon: <ImageIcon size={18}/>, label: 'Image' },
    { id: 'link', icon: <LinkIcon size={18}/>, label: 'Link' },
    { id: 'video', icon: <Video size={18}/>, label: 'Video' },
    { id: 'project', icon: <Layout size={18}/>, label: 'Project' },
  ];

  const resetForm = () => {
    setType('note');
    setTitle('');
    setContent('');
    setUrl('');
    setImageFile(null);
    setDragActive(false);
    setError('');
  };

  const handleClose = () => {
    if (saving) {
      return;
    }
    resetForm();
    onClose();
  };

  const handleFileSelection = (file) => {
    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    setError('');
    setImageFile(file);
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }

    if (type === 'image' && !imageFile && !url.trim()) {
      setError('Add an image by upload/drag-drop or provide an image URL.');
      return;
    }

    if ((type === 'video' || type === 'link') && !url.trim()) {
      setError('URL is required for this content type.');
      return;
    }

    setError('');

    if (onSave) {
      await onSave({
        type,
        title: title.trim(),
        content: content.trim(),
        url: url.trim(),
        imageFile,
      });
    }

    resetForm();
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
              <h3>Add to Board</h3>
              <button style={closeBtnStyle} onClick={handleClose}><X size={20} /></button>
            </div>
            
            <div style={typeSelectorStyle}>
              {types.map(t => (
                <button
                  key={t.id}
                  style={{...typeBtnStyle, ...(type === t.id ? typeBtnActive : {})}}
                  onClick={() => setType(t.id)}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div style={bodyStyle}>
              <label style={labelStyle}>Title</label>
              <input type="text" className="input-field" placeholder="Item title" value={title} onChange={(event) => setTitle(event.target.value)} />
              
              {(type === 'note' || type === 'project') && (
                <>
                  <label style={labelStyle}>Description / Content</label>
                  <textarea className="input-field" placeholder="Content here..." rows={4} style={{ resize: 'vertical' }} value={content} onChange={(event) => setContent(event.target.value)}></textarea>
                </>
              )}

              {(type === 'image' || type === 'video' || type === 'link') && (
                <>
                  <label style={labelStyle}>URL</label>
                  <input type="text" className="input-field" placeholder="https://..." value={url} onChange={(event) => setUrl(event.target.value)} />
                </>
              )}

              {type === 'image' && (
                <>
                  <label style={labelStyle}>Upload Image</label>
                  <div
                    style={{ ...dropZoneStyle, ...(dragActive ? dropZoneActiveStyle : {}) }}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={(event) => {
                      event.preventDefault();
                      setDragActive(false);
                      const droppedFile = event.dataTransfer.files?.[0];
                      handleFileSelection(droppedFile);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>Drag & drop an image here, or click to upload</p>
                    {imageFile ? <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>Selected: {imageFile.name}</p> : null}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(event) => handleFileSelection(event.target.files?.[0])}
                  />
                </>
              )}

              {error ? <p style={errorTextStyle}>{error}</p> : null}

              <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleSubmit} disabled={saving}>
                {saving ? 'Saving...' : 'Save Item'}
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
  maxWidth: '500px',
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

const typeSelectorStyle = {
  display: 'flex',
  gap: '0.5rem',
  marginBottom: '1.5rem',
  overflowX: 'auto',
  paddingBottom: '0.5rem',
};

const typeBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '0.6rem 1rem',
  borderRadius: '20px',
  border: '1px solid #ddd',
  background: 'transparent',
  cursor: 'pointer',
  fontSize: '0.85rem',
  color: '#555',
  transition: 'all 0.2s',
  whiteSpace: 'nowrap',
};

const typeBtnActive = {
  background: 'var(--text)',
  color: 'white',
  borderColor: 'var(--text)',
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

const dropZoneStyle = {
  border: '1px dashed #bbb',
  borderRadius: '10px',
  padding: '1rem',
  textAlign: 'center',
  cursor: 'pointer',
  marginBottom: '1rem',
  background: 'rgba(255,255,255,0.6)',
};

const dropZoneActiveStyle = {
  borderColor: '#666',
  background: 'rgba(255,255,255,0.9)',
};

const errorTextStyle = {
  color: '#b42318',
  fontSize: '0.85rem',
  marginTop: '-0.25rem',
};

export default AddItemModal;
