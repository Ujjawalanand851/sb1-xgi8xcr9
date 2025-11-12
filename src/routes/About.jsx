import { Link } from 'react-router-dom';
import { ArrowLeft, Mic, Shield, Zap, Code, Download } from 'lucide-react';
import Topbar from '../components/Topbar';

export default function About() {
  const handleExportSession = () => {
    const currentSession = JSON.parse(localStorage.getItem('voicebank_sessions') || '[]')[0];
    if (currentSession) {
      const dataStr = JSON.stringify(currentSession, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', 'voicebank-current-session.json');
      linkElement.click();
    } else {
      alert('No active session to export');
    }
  };

  const features = [
    {
      icon: <Mic size={24} />,
      title: 'Voice-First Interface',
      description: 'Natural voice commands with real-time speech recognition and synthesis.',
    },
    {
      icon: <Shield size={24} />,
      title: 'Secure Transactions',
      description: 'OTP verification for all sensitive banking operations.',
    },
    {
      icon: <Zap size={24} />,
      title: 'Real-Time Feedback',
      description: 'Live waveform visualizations and instant voice responses.',
    },
    {
      icon: <Code size={24} />,
      title: 'Modern Tech Stack',
      description: 'Built with React, Web Speech API, and Web Audio API.',
    },
  ];

  const techStack = [
    'React 18',
    'React Router',
    'Tailwind CSS',
    'Web Speech API',
    'Web Audio API',
    'LocalStorage',
    'Vite',
  ];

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

        <div className="text-center mb-12">
          <div className="inline-block w-20 h-20 rounded-2xl bg-gradient-accent flex items-center justify-center mb-4">
            <span className="text-4xl font-bold text-white">VB</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
            VoiceBank
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A polished voice-first banking assistant demo showcasing modern web technologies
            and accessible design principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-6 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-100 mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="glass-card p-8 rounded-xl mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">Persona & Features</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              <strong className="text-teal-400">Target User:</strong> Banking customers who want a
              convenient, hands-free way to manage their accounts using voice commands.
            </p>
            <p>
              <strong className="text-teal-400">Key Features:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Check account balance with natural voice commands</li>
              <li>Transfer money with voice-guided OTP confirmation</li>
              <li>View transaction history</li>
              <li>Real-time waveform visualization during voice interaction</li>
              <li>Text-to-speech responses for hands-free operation</li>
              <li>Persistent conversation history with localStorage</li>
              <li>Full accessibility support (ARIA labels, keyboard navigation, focus management)</li>
            </ul>
          </div>
        </div>

        <div className="glass-card p-8 rounded-xl mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-lg bg-navy-800 border border-navy-600 text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 rounded-xl mb-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">Accessibility Features</h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-300">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
              <div>
                <strong>ARIA Labels:</strong> All interactive elements have proper aria-label
                attributes for screen readers.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
              <div>
                <strong>Keyboard Navigation:</strong> Full keyboard support with visible focus
                states.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
              <div>
                <strong>Focus Trap:</strong> Modal dialogs implement focus trapping for better
                accessibility.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
              <div>
                <strong>Live Regions:</strong> aria-live attributes for dynamic content updates.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
              <div>
                <strong>High Contrast:</strong> Optional high contrast mode for improved
                visibility.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-400 mt-2"></div>
              <div>
                <strong>Font Sizing:</strong> Adjustable font sizes meeting WCAG AA standards.
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 rounded-xl">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">Export & Resources</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleExportSession}
              className="px-6 py-3 rounded-lg bg-gradient-accent text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Export Current Session
            </button>
            <Link
              to="/history"
              className="px-6 py-3 rounded-lg glass-card text-gray-300 font-semibold hover:bg-navy-700 transition-all flex items-center justify-center gap-2"
            >
              View All Sessions
            </Link>
          </div>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>VoiceBank Demo &copy; 2025 - Built with modern web technologies</p>
        </div>
      </div>
    </div>
  );
}
