import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import ArchiveCard from '../components/ArchiveCard';
import AddItemModal from '../components/AddItemModal';
import { authHeader, getApiBaseUrl } from '../utils/auth';

const boardItems = {
  s1: [
    { id: '1', type: 'image', title: 'Studio Portrait', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600' },
    { id: '2', type: 'note', title: 'Lighting setup', description: 'Use Rembrandt lighting for the next shoot.' },
  ],
  s2: [
    { id: '3', type: 'image', title: 'Mountain Range', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600' },
    { id: '4', type: 'video', title: 'Drone Footage over Alps' },
  ],
  r1: [
    { id: '5', type: 'image', title: 'Desk Setup', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600' },
    { id: '6', type: 'link', title: 'React Documentation', url: 'https://react.dev' },
  ],
  r2: [
    { id: '7', type: 'note', title: 'App Idea', description: 'Next JS dashboard with AI integration.' },
    { id: '8', type: 'project', title: 'The Archive', description: 'Personal content curation platform inspired by Pinterest.' },
  ],
  c1: [
    { id: '9', type: 'note', title: '1984 by George Orwell', description: 'Must read again.' },
    { id: '10', type: 'link', title: 'Goodreads', url: 'https://goodreads.com' },
  ],
  c2: [
    { id: '11', type: 'note', title: 'Quote', description: '"The only limit to our realization of tomorrow is our doubts of today." - FDR' },
  ],
  v1: [
    { id: '12', type: 'video', title: 'Wonderwall Cover' },
    { id: '13', type: 'note', title: 'Chords', description: 'Em7, G, Dsus4, A7sus4' },
  ],
  v2: [
    { id: '14', type: 'image', title: 'Fender Acoustic', url: 'https://images.unsplash.com/photo-1550227838-89c093a382c7?w=600' },
  ],
  ve1: [
    { id: '15', type: 'note', title: 'Push Day', description: 'Bench press, Overhead press, Tricep extensions.' },
    { id: '16', type: 'video', title: 'Proper Squat Form' },
  ],
  ve2: [
    { id: '17', type: 'note', title: 'Meal Prep', description: 'Chicken, Rice, Broccoli, repeat.' },
  ],
  y1: [
    { id: '18', type: 'image', title: 'RGB Build', url: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600' },
    { id: '19', type: 'link', title: 'PC Part Picker', url: 'https://pcpartpicker.com' },
  ],
  y2: [
    { id: '20', type: 'video', title: 'Valorant Clutch 1v5' },
    { id: '21', type: 'video', title: 'Apex Ace' },
  ],
};

const initialItems = [
  { id: '1', type: 'image', title: 'Ferrari F40', url: 'https://images.unsplash.com/photo-1542385262-cea2c96c42a2?q=80&w=600' },
  { id: '2', type: 'note', title: 'Startup Idea', description: 'AI drone autopilot landing system for delivery drones.' },
  { id: '3', type: 'video', title: 'F22 Raptor Maneuvers' },
  { id: '4', type: 'link', title: 'React Documentation', url: 'https://react.dev' },
  { id: '5', type: 'project', title: 'The Archive', description: 'Personal content curation platform inspired by Pinterest.' },
];

const boardTitles = {
  s1: 'Portraits',
  s2: 'Landscapes',
  r1: 'Setup',
  r2: 'Inspiration',
  c1: 'Reading List',
  c2: 'Quotes',
  v1: 'Acoustic Covers',
  v2: 'Gear',
  ve1: 'Workouts',
  ve2: 'Diet Plans',
  y1: 'Dream Builds',
  y2: 'Clips',
};

const Board = () => {
  const { boardId } = useParams();
  const [items, setItems] = useState(boardItems[boardId] || initialItems);
  const [isModalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // ... (sensors state)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event) => {
    // ...
    const { active, over } = event;
    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  useEffect(() => {
    const loadItems = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${getApiBaseUrl()}/api/items/${boardId}`, {
          headers: {
            ...authHeader(),
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load board items');
        }

        const data = await response.json();
        const normalized = Array.isArray(data)
          ? data.map((item) => ({
              id: item._id,
              type: item.type,
              title: item.title,
              content: item.content,
              description: item.content,
              url: item.imageUrl || item.link || '',
            }))
          : [];

        setItems(normalized);
      } catch (_error) {
        setError('Could not load items for this board.');
      } finally {
        setLoading(false);
      }
    };

    loadItems();
  }, [boardId]);

  const handleCreateItem = async ({ type, title, content, url, imageFile }) => {
    setSaving(true);
    setError('');

    try {
      const payload = new FormData();
      payload.append('boardId', boardId);
      payload.append('type', type);
      payload.append('title', title);

      if (type === 'image') {
        if (imageFile) {
          payload.append('image', imageFile);
        } else if (url) {
          payload.append('link', url);
        }
      } else if (type === 'video' || type === 'link') {
        payload.append('link', url);
      } else {
        payload.append('content', content);
      }

      const response = await fetch(`${getApiBaseUrl()}/api/items`, {
        method: 'POST',
        headers: {
          ...authHeader(),
        },
        body: payload,
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_parseError) {
        data = {};
      }

      if (!response.ok) {
        throw new Error(data.message || 'Unable to create item');
      }

      setItems((previous) => ([
        {
          id: data._id,
          type: data.type,
          title: data.title,
          content: data.content,
          description: data.content,
          url: data.imageUrl || data.link || '',
        },
        ...previous,
      ]));
      setModalOpen(false);
    } catch (requestError) {
      setError(requestError.message || 'Unable to create item.');
    } finally {
      setSaving(false);
    }
  };

  const displayTitle = useMemo(() => boardTitles[boardId] || boardId?.replace('-', ' '), [boardId]);

  return (
    <div className="page-container">
      <div style={headerStyle}>
        <h1 style={{ textTransform: 'capitalize' }}>{displayTitle}</h1>
        <div style={headerRightStyle}>
          <p style={{ color: '#666' }}>{items.length} items</p>
          <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={16} /> Add Content
          </button>
        </div>
      </div>

      {loading ? <p>Loading items...</p> : null}
      {error ? <p style={errorStyle}>{error}</p> : null}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <div className="columns-container">
            {/* Basic masonry simulation using columns */}
            {items.map(item => (
              <ArchiveCard key={item.id} item={item} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button className="floating-fab" onClick={() => setModalOpen(true)}>
        <Plus />
      </button>

      <AddItemModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} onSave={handleCreateItem} saving={saving} />
    </div>
  );
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '3rem',
  paddingBottom: '1rem',
  borderBottom: '1px solid #eaeaea',
};

const headerRightStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

const errorStyle = {
  color: '#b42318',
  marginBottom: '1rem',
};

export default Board;
