import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Settings, History, Info, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Topbar({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('voicebank_token');
    localStorage.removeItem('voicebank_user');
    navigate('/login');
  };

  const token = localStorage.getItem('voicebank_token');

  return (
    <nav className="glass-card fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-4">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-lg hover:bg-navy-700 transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={24} />
          </button>
        )}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-accent flex items-center justify-center">
            <span className="text-xl font-bold text-white">VB</span>
          </div>
          <span className="text-xl font-semibold bg-gradient-accent bg-clip-text text-transparent">
            VoiceBank
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <Link
          to="/"
          className={`p-2 rounded-lg transition-colors ${
            location.pathname === '/'
              ? 'bg-teal-500/20 text-teal-400'
              : 'hover:bg-navy-700 text-gray-300'
          }`}
          aria-label="Home"
        >
          <Home size={20} />
        </Link>
        <Link
          to="/history"
          className={`p-2 rounded-lg transition-colors ${
            location.pathname === '/history'
              ? 'bg-teal-500/20 text-teal-400'
              : 'hover:bg-navy-700 text-gray-300'
          }`}
          aria-label="History"
        >
          <History size={20} />
        </Link>
        <Link
          to="/settings"
          className={`p-2 rounded-lg transition-colors ${
            location.pathname === '/settings'
              ? 'bg-teal-500/20 text-teal-400'
              : 'hover:bg-navy-700 text-gray-300'
          }`}
          aria-label="Settings"
        >
          <Settings size={20} />
        </Link>
        <Link
          to="/about"
          className={`p-2 rounded-lg transition-colors ${
            location.pathname === '/about'
              ? 'bg-teal-500/20 text-teal-400'
              : 'hover:bg-navy-700 text-gray-300'
          }`}
          aria-label="About"
        >
          <Info size={20} />
        </Link>

        {token && (
          <div className="relative">
            <button
              onClick={() => setShowLogout(!showLogout)}
              className="p-2 rounded-lg hover:bg-navy-700 text-gray-300 transition-colors"
              aria-label="Logout"
            >
              <LogOut size={20} />
            </button>
            {showLogout && (
              <div className="absolute right-0 top-12 glass-card p-2 min-w-[120px]">
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left rounded hover:bg-navy-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
