import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, User, Lock } from 'lucide-react';
import { login } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await login(username, password);

      if (result.success) {
        localStorage.setItem('voicebank_token', result.token);
        localStorage.setItem('voicebank_user', JSON.stringify(result.user));
        console.log('[INFO] Login successful:', result.user.name);
        navigate('/');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      console.error('[ERROR] Login error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setIsLoading(true);

    try {
      const result = await login('demo', 'demo');

      if (result.success) {
        localStorage.setItem('voicebank_token', result.token);
        localStorage.setItem('voicebank_user', JSON.stringify(result.user));
        console.log('[INFO] Demo login successful');
        navigate('/');
      }
    } catch (err) {
      console.error('[ERROR] Demo login error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-navy-950">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-block w-16 h-16 rounded-2xl bg-gradient-accent flex items-center justify-center mb-4">
            <span className="text-3xl font-bold text-white">VB</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">
            VoiceBank
          </h1>
          <p className="text-gray-400">Your voice-powered banking assistant</p>
        </div>

        <div className="glass-card p-8 rounded-2xl">
          <h2 className="text-2xl font-semibold text-gray-100 mb-6">Sign In</h2>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                Username
              </label>
              <div className="relative">
                <User size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full pl-10 pr-4 py-3 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100 placeholder-gray-500"
                  required
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100 placeholder-gray-500"
                  required
                  autoComplete="current-password"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30" role="alert">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-lg bg-gradient-accent text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                'Signing in...'
              ) : (
                <>
                  <LogIn size={20} />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <button
              onClick={handleDemoLogin}
              disabled={isLoading}
              className="w-full py-3 rounded-lg glass-card text-gray-300 font-medium hover:bg-navy-700 transition-all disabled:opacity-50"
            >
              Try Demo Account
            </button>
          </div>

          <div className="mt-6 text-center">
            <Link to="/about" className="text-sm text-teal-400 hover:text-teal-300">
              Learn more about VoiceBank
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
