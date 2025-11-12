import { useState, useCallback, useRef, useEffect } from 'react';

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const utteranceRef = useRef(null);
  const onStartCallbackRef = useRef(null);
  const onEndCallbackRef = useRef(null);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);

      const englishVoice =
        availableVoices.find((v) => v.lang.startsWith('en-')) ||
        availableVoices[0];
      setSelectedVoice(englishVoice);
    };

    loadVoices();

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = useCallback(
    (text, options = {}) => {
      return new Promise((resolve, reject) => {
        if (!text) {
          reject(new Error('No text provided'));
          return;
        }

        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = options.voice || selectedVoice;
        utterance.rate = options.rate || 1.0;
        utterance.pitch = options.pitch || 1.0;
        utterance.volume = options.volume || 1.0;

        utterance.onstart = () => {
          setIsSpeaking(true);
          if (onStartCallbackRef.current) {
            onStartCallbackRef.current();
          }
        };

        utterance.onend = () => {
          setIsSpeaking(false);
          if (onEndCallbackRef.current) {
            onEndCallbackRef.current();
          }
          resolve();
        };

        utterance.onerror = (event) => {
          console.error('Speech synthesis error:', event);
          setIsSpeaking(false);
          reject(event);
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      });
    },
    [selectedVoice]
  );

  const stop = useCallback(() => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const setCallbacks = useCallback((onStart, onEnd) => {
    onStartCallbackRef.current = onStart;
    onEndCallbackRef.current = onEnd;
  }, []);

  return {
    isSpeaking,
    voices,
    selectedVoice,
    setSelectedVoice,
    speak,
    stop,
    setCallbacks,
  };
}
