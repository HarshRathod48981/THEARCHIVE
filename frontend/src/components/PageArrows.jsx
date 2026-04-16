import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PageArrows = () => {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      <button type="button" className="btn btn-secondary" style={arrowButtonStyle} onClick={() => navigate(-1)} aria-label="Go back">
        <ChevronLeft size={18} />
      </button>
      <button type="button" className="btn btn-secondary" style={arrowButtonStyle} onClick={() => navigate(1)} aria-label="Go forward">
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

const containerStyle = {
  position: 'fixed',
  left: '1rem',
  top: '50%',
  transform: 'translateY(-50%)',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem',
  zIndex: 3000,
};

const arrowButtonStyle = {
  width: '46px',
  height: '46px',
  padding: 0,
  background: 'var(--text)',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.18)',
  boxShadow: 'var(--shadow-hover)',
};

export default PageArrows;
