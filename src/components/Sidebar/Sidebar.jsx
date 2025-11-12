import { Plus, X } from 'lucide-react';
import ChatListItem from './ChatListItem';

export default function Sidebar({
  sessions,
  currentSessionId,
  onNewSession,
  onSelectSession,
  isOpen,
  onClose,
}) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed md:static top-16 left-0 bottom-0 w-64 glass-card p-4 z-40 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
        aria-label="Chat sessions sidebar"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-100">Conversations</h2>
          <button
            onClick={onClose}
            className="md:hidden p-1 rounded hover:bg-navy-700 transition-colors"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <button
          onClick={onNewSession}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-gradient-accent text-white font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
          aria-label="New conversation"
        >
          <Plus size={20} />
          New Conversation
        </button>

        <div className="space-y-2 overflow-y-auto scrollbar-thin" style={{ maxHeight: 'calc(100vh - 220px)' }}>
          {sessions.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No conversations yet</p>
          ) : (
            sessions.map((session) => (
              <ChatListItem
                key={session.id}
                session={session}
                isActive={session.id === currentSessionId}
                onClick={() => onSelectSession(session.id)}
              />
            ))
          )}
        </div>
      </aside>
    </>
  );
}
