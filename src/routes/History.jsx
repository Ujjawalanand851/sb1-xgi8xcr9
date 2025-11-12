import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Trash2, Edit2, Check, X } from 'lucide-react';
import Topbar from '../components/Topbar';
import { useLocalSessions } from '../hooks/useLocalSessions';

export default function History() {
  const { sessions, updateSession, deleteSession } = useLocalSessions();
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const handleStartEdit = (session) => {
    setEditingId(session.id);
    setEditTitle(session.title);
  };

  const handleSaveEdit = (sessionId) => {
    if (editTitle.trim()) {
      updateSession(sessionId, { title: editTitle.trim() });
    }
    setEditingId(null);
    setEditTitle('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const handleDelete = (sessionId) => {
    if (confirm('Are you sure you want to delete this conversation?')) {
      deleteSession(sessionId);
    }
  };

  const handleExport = (session) => {
    const dataStr = JSON.stringify(session, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `voicebank-session-${session.id}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-navy-950">
      <Topbar />

      <div className="pt-20 px-4 pb-8 max-w-6xl mx-auto">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Chat
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-100 mb-8">Conversation History</h1>

        {sessions.length === 0 ? (
          <div className="glass-card p-12 rounded-xl text-center">
            <p className="text-gray-400 text-lg">No conversations yet</p>
            <Link
              to="/"
              className="inline-block mt-4 px-6 py-3 rounded-lg bg-gradient-accent text-white font-semibold hover:shadow-lg transition-all"
            >
              Start New Conversation
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((session) => (
              <div key={session.id} className="glass-card p-6 rounded-xl">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {editingId === session.id ? (
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100"
                          autoFocus
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(session.id);
                            if (e.key === 'Escape') handleCancelEdit();
                          }}
                        />
                        <button
                          onClick={() => handleSaveEdit(session.id)}
                          className="p-2 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition-colors"
                          aria-label="Save"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="p-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition-colors"
                          aria-label="Cancel"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ) : (
                      <h2 className="text-xl font-semibold text-gray-100 mb-2">
                        {session.title}
                      </h2>
                    )}

                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <span>Created: {formatDate(session.createdAt)}</span>
                      <span>Updated: {formatDate(session.updatedAt)}</span>
                      <span>{session.messages.length} messages</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleStartEdit(session)}
                      className="p-2 rounded-lg hover:bg-navy-700 text-gray-400 hover:text-teal-400 transition-colors"
                      aria-label="Rename"
                      title="Rename"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleExport(session)}
                      className="p-2 rounded-lg hover:bg-navy-700 text-gray-400 hover:text-purple-400 transition-colors"
                      aria-label="Export JSON"
                      title="Export JSON"
                    >
                      <Download size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(session.id)}
                      className="p-2 rounded-lg hover:bg-navy-700 text-gray-400 hover:text-red-400 transition-colors"
                      aria-label="Delete"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {session.messages.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-navy-700">
                    <p className="text-sm text-gray-400 line-clamp-2">
                      Last message: {session.messages[session.messages.length - 1].text}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
