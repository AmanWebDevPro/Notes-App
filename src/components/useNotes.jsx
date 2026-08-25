import { useState, useEffect } from 'react';

const STORAGE_KEY = 'notes-app';

export default function useNotes() {
  const [notes, setNotes] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const addNote = (title, description) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      description,
      favorite: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const updateNote = (id, title, description) => {
    setNotes(prev =>
      prev.map(n =>
        n.id === id ? { ...n, title, description, updatedAt: new Date().toISOString() } : n
      )
    );
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const toggleFavorite = (id) => {
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, favorite: !n.favorite } : n))
    );
  };

  const getNoteById = (id) => notes.find(n => n.id === id);

  return { notes, addNote, updateNote, deleteNote, toggleFavorite, getNoteById };
}
