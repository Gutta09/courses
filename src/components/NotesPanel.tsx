'use client';

import { useState, useEffect } from 'react';
import { Icon } from './Icons';

interface Note {
  id: string;
  content: string;
  createdAt: string;
  timestamp?: number;
}

export default function NotesPanel({ videoUrl, topic }: { videoUrl: string; topic: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const fetchNotes = async () => {
    try {
      const res = await fetch(`/api/notes/list?videoUrl=${encodeURIComponent(videoUrl)}`);
      if (res.ok) {
        const data = await res.json();
        setNotes(data.notes || []);
      }
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [videoUrl, fetchNotes]);

  const handleSaveNote = async () => {
    if (!newNote.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/notes/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl,
          topic,
          content: newNote,
        }),
      });

      if (res.ok) {
        setNewNote('');
        await fetchNotes();
      }
    } catch (err) {
      console.error('Error saving note:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      const res = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchNotes();
      }
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 mt-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between mb-3 hover:text-blue-400 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon.File className="w-5 h-5 text-yellow-400" />
          <span className="font-medium">📝 Notes ({notes.length})</span>
        </div>
        <Icon.ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      {isExpanded && (
        <div className="space-y-3">
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add a note to help you understand this topic better..."
              rows={3}
              className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded text-white text-sm placeholder-zinc-500"
            />
            <button
              onClick={handleSaveNote}
              disabled={isLoading || !newNote.trim()}
              className="mt-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Saving...' : 'Save Note'}
            </button>
          </div>

          {notes.length > 0 && (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {notes.map((note) => (
                <div key={note.id} className="bg-yellow-950/30 border border-yellow-800/50 rounded p-2.5 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-yellow-200 flex-1">{note.content}</p>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="text-zinc-500 hover:text-red-400 shrink-0"
                    >
                      <Icon.Times className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">
                    {new Date(note.createdAt).toLocaleDateString()} {new Date(note.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
