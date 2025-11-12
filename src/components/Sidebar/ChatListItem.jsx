import { MessageSquare } from 'lucide-react';

export default function ChatListItem({ session, isActive, onClick }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getPreview = () => {
    if (session.messages.length === 0) return 'No messages yet';
    const lastMessage = session.messages[session.messages.length - 1];
    return lastMessage.text.slice(0, 50) + (lastMessage.text.length > 50 ? '...' : '');
  };

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3 rounded-lg transition-all ${
        isActive
          ? 'bg-gradient-accent text-white shadow-lg'
          : 'hover:bg-navy-700 text-gray-300'
      }`}
      aria-label={`Load session ${session.title}`}
    >
      <div className="flex items-start gap-3">
        <MessageSquare size={18} className="mt-1 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm truncate">{session.title}</h3>
          <p className={`text-xs truncate ${isActive ? 'text-gray-100' : 'text-gray-400'}`}>
            {getPreview()}
          </p>
          <p className={`text-xs mt-1 ${isActive ? 'text-gray-200' : 'text-gray-500'}`}>
            {formatDate(session.updatedAt)}
          </p>
        </div>
      </div>
    </button>
  );
}
