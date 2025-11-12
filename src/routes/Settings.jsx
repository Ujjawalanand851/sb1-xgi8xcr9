import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import Topbar from '../components/Topbar';

const SETTINGS_KEY = 'voicebank_settings';

const defaultSettings = {
  theme: 'dark',
  ttsVoice: '',
  waveformEnabled: true,
  fontSize: 'medium',
  highContrast: false,
};

function loadSettings() {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaultSettings;
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [voices, setVoices] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = settings.fontSize === 'large' ? '18px' : '16px';

    if (settings.highContrast) {
      root.style.setProperty('--color-bg-glass', 'rgba(0, 33, 71, 0.9)');
    } else {
      root.style.setProperty('--color-bg-glass', 'rgba(0, 33, 71, 0.6)');
    }
  }, [settings.fontSize, settings.highContrast]);

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-navy-950">
      <Topbar />

      <div className="pt-20 px-4 pb-8 max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Chat
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-100 mb-8">Settings</h1>

        <div className="space-y-6">
          <div className="glass-card p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-gray-100 mb-4">Appearance</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="theme" className="block text-sm font-medium text-gray-300 mb-2">
                  Theme
                </label>
                <select
                  id="theme"
                  value={settings.theme}
                  onChange={(e) => handleChange('theme', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100"
                >
                  <option value="dark">Dark</option>
                  <option value="light" disabled>Light (Coming Soon)</option>
                </select>
              </div>

              <div>
                <label htmlFor="fontSize" className="block text-sm font-medium text-gray-300 mb-2">
                  Font Size
                </label>
                <select
                  id="fontSize"
                  value={settings.fontSize}
                  onChange={(e) => handleChange('fontSize', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100"
                >
                  <option value="medium">Medium (16px)</option>
                  <option value="large">Large (18px)</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor="highContrast" className="block text-sm font-medium text-gray-300">
                    High Contrast Mode
                  </label>
                  <p className="text-xs text-gray-500 mt-1">Increase visibility for better readability</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    id="highContrast"
                    checked={settings.highContrast}
                    onChange={(e) => handleChange('highContrast', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-navy-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-teal-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h2 className="text-xl font-semibold text-gray-100 mb-4">Voice & Audio</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="ttsVoice" className="block text-sm font-medium text-gray-300 mb-2">
                  Text-to-Speech Voice
                </label>
                <select
                  id="ttsVoice"
                  value={settings.ttsVoice}
                  onChange={(e) => handleChange('ttsVoice', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100"
                >
                  <option value="">Default Voice</option>
                  {voices.map((voice, index) => (
                    <option key={index} value={voice.name}>
                      {voice.name} ({voice.lang})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label htmlFor="waveformEnabled" className="block text-sm font-medium text-gray-300">
                    Waveform Visualization
                  </label>
                  <p className="text-xs text-gray-500 mt-1">Show audio waveforms during voice interaction</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    id="waveformEnabled"
                    checked={settings.waveformEnabled}
                    onChange={(e) => handleChange('waveformEnabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-navy-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-teal-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="px-6 py-3 rounded-lg bg-gradient-accent text-white font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Save size={20} />
              {saved ? 'Saved!' : 'Save Settings'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
