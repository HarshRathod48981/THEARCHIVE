import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FileText, Image as ImageIcon, Link as LinkIcon, Video, Layout } from 'lucide-react';
import { getApiBaseUrl } from '../utils/auth';

const ArchiveCard = ({ item }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });

  const getResolvedUrl = (value) => {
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

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    ...cardContainerStyle,
  };

  const renderContent = () => {
    switch(item.type) {
      case 'note':
        return (
          <div style={contentStyle}>
            <p style={{ margin: '0.5rem 0', color: '#555', fontSize: '0.95rem' }}>{item.content || item.description}</p>
          </div>
        );
      case 'image':
        return (
          <img src={getResolvedUrl(item.url) || 'https://images.unsplash.com/photo-1542385262-cea2c96c42a2?q=80&w=600'} alt={item.title} style={imageStyle} />
        );
      case 'video':
        return (
          <div style={videoBoxStyle}>
            <Video size={32} color="#aaa" />
          </div>
        );
      case 'link':
        return (
          <a href={getResolvedUrl(item.url)} target="_blank" rel="noreferrer" style={{ color: '#0066cc', fontSize: '0.9rem', wordBreak: 'break-all' }}>
            {getResolvedUrl(item.url) || 'https://example.com'}
          </a>
        );
      case 'project':
        return (
          <div style={contentStyle}>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>{item.description || 'A software project'}</p>
          </div>
        );
      default:
        return null;
    }
  };

  const getIcon = () => {
    switch(item.type) {
      case 'note': return <FileText size={16} />;
      case 'image': return <ImageIcon size={16} />;
      case 'video': return <Video size={16} />;
      case 'link': return <LinkIcon size={16} />;
      case 'project': return <Layout size={16} />;
      default: return null;
    }
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="glass-panel archive-card">
      {item.type === 'image' && renderContent()}
      <div style={paddingContainer}>
        <div style={headerStyle}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#888' }}>
            {getIcon()} <span style={{ textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 600 }}>{item.type}</span>
          </span>
        </div>
        <h4 style={titleStyle}>{item.title}</h4>
        {item.type !== 'image' && renderContent()}
      </div>
    </div>
  );
};

const cardContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  cursor: 'grab',
  marginBottom: '1.5rem',
  breakInside: 'avoid',
};

const paddingContainer = {
  padding: '1.2rem',
};

const imageStyle = {
  width: '100%',
  display: 'block',
  borderBottom: '1px solid var(--glass-border)',
};

const videoBoxStyle = {
  width: '100%',
  height: '160px',
  background: '#e0e0e0',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '8px',
  marginTop: '0.5rem',
};

const headerStyle = {
  marginBottom: '0.5rem',
};

const titleStyle = {
  margin: '0',
  fontSize: '1.1rem',
  fontWeight: '600',
  color: 'var(--text)',
};

const contentStyle = {
  marginTop: '0.5rem',
};

export default ArchiveCard;
