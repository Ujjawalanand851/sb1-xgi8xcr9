import { Trash2, Activity } from 'lucide-react';

export default function RightPanel({ logs, onClearLogs }) {
  const getLevelColor = (level) => {
    switch (level) {
      case 'INFO':
        return 'text-teal-400';
      case 'WARN':
        return 'text-yellow-400';
      case 'ERROR':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <aside className="w-80 glass-card p-4 overflow-hidden flex flex-col" aria-label="Observability panel">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity size={20} className="text-purple-400" />
          <h2 className="text-lg font-semibold text-gray-100">Activity Log</h2>
        </div>
        <button
          onClick={onClearLogs}
          className="p-2 rounded-lg hover:bg-navy-700 transition-colors text-gray-400 hover:text-red-400"
          aria-label="Clear logs"
          title="Clear logs"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-2">
        {logs.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-8">No activity yet</p>
        ) : (
          logs.slice().reverse().map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-lg bg-navy-800/40 border border-navy-700 hover:border-navy-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className={`text-xs font-semibold ${getLevelColor(log.level)}`}>
                  {log.level}
                </span>
                <time className="text-xs text-gray-500">{formatTime(log.timestamp)}</time>
              </div>
              <p className="text-sm text-gray-300 leading-snug">{log.message}</p>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
