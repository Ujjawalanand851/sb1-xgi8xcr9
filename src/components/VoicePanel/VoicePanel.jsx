import { useState, useEffect } from 'react';
import { Mic, MicOff, Send, Volume2, VolumeX, Eye, EyeOff } from 'lucide-react';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { createAudioAnalyser, stopAudioAnalyser } from '../../utils/audio';
import WaveformCanvas from '../WaveformCanvas/WaveformCanvas';
import Transcript from './Transcript';

export default function VoicePanel({ onCommand, disabled }) {
  const [textInput, setTextInput] = useState('');
  const [audioData, setAudioData] = useState(null);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [visualize, setVisualize] = useState(true);
  const [muted, setMuted] = useState(false);

  const {
    isListening,
    interimTranscript,
    error: speechError,
    isSupported: recognitionSupported,
    start: startListening,
    stop: stopListening,
  } = useSpeechRecognition();

  const { isSpeaking, speak, stop: stopSpeaking, setCallbacks } = useSpeechSynthesis();

  useEffect(() => {
    setCallbacks(
      () => {},
      () => {}
    );
  }, [setCallbacks]);

  const handleMicToggle = async () => {
    if (disabled) return;

    if (isListening) {
      stopListening();
      stopAudioAnalyser();
      setAudioData(null);
    } else {
      try {
        if (visualize) {
          const data = await createAudioAnalyser();
          setAudioData(data);
        }

        startListening((finalTranscript) => {
          handleCommand(finalTranscript);
          stopAudioAnalyser();
          setAudioData(null);
        });
      } catch (error) {
        console.error('Error starting microphone:', error);
      }
    }
  };

  const handleCommand = (text) => {
    if (text.trim()) {
      onCommand(text, autoSpeak && !muted ? speak : null);
      setTextInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleCommand(textInput);
    }
  };

  const handleMicKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleMicToggle();
    }
  };

  return (
    <div className="glass-card p-6 space-y-4">
      {visualize && (
        <WaveformCanvas
          isActive={isListening}
          analyserNode={audioData?.analyserNode}
          dataArray={audioData?.dataArray}
          isSpeaking={isSpeaking}
        />
      )}

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={handleMicToggle}
          onKeyPress={handleMicKeyPress}
          disabled={disabled || !recognitionSupported}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all transform hover:scale-105 focus:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
            isListening
              ? 'bg-red-500 shadow-lg shadow-red-500/50 animate-pulse'
              : 'bg-gradient-accent shadow-lg'
          }`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
          aria-pressed={isListening}
        >
          {isListening ? <MicOff size={32} /> : <Mic size={32} />}
        </button>

        {!recognitionSupported && (
          <p className="text-sm text-red-400">Speech recognition not supported</p>
        )}

        {speechError && <p className="text-sm text-red-400">{speechError}</p>}

        <Transcript text={interimTranscript} isInterim={true} />
      </div>

      <div className="space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your command..."
            disabled={disabled}
            className="flex-1 px-4 py-3 rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100 placeholder-gray-500 disabled:opacity-50"
            aria-label="Text input for command"
          />
          <button
            onClick={() => handleCommand(textInput)}
            disabled={disabled || !textInput.trim()}
            className="px-6 py-3 rounded-lg bg-gradient-accent text-white font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send command"
          >
            <Send size={20} />
          </button>
        </div>

        <div className="flex gap-2 justify-center flex-wrap">
          <button
            onClick={() => setAutoSpeak(!autoSpeak)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              autoSpeak
                ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                : 'glass-card text-gray-400'
            }`}
            aria-label="Toggle auto-speak"
            aria-pressed={autoSpeak}
          >
            Auto-Speak
          </button>

          <button
            onClick={() => {
              setMuted(!muted);
              if (!muted && isSpeaking) {
                stopSpeaking();
              }
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              muted
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'glass-card text-gray-400'
            }`}
            aria-label={muted ? 'Unmute' : 'Mute'}
            aria-pressed={muted}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            {muted ? 'Muted' : 'Sound On'}
          </button>

          <button
            onClick={() => setVisualize(!visualize)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              visualize
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                : 'glass-card text-gray-400'
            }`}
            aria-label="Toggle visualization"
            aria-pressed={visualize}
          >
            {visualize ? <Eye size={16} /> : <EyeOff size={16} />}
            Visualize
          </button>
        </div>
      </div>
    </div>
  );
}
