import { useState, useEffect, useRef } from 'react';
import { X, AlertCircle, CheckCircle } from 'lucide-react';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

export default function OTPModal({ isOpen, onClose, onSubmit, transactionData }) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  const {
    isListening: recognitionListening,
    interimTranscript,
    start: startListening,
    stop: stopListening,
    isSupported,
  } = useSpeechRecognition();

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();

      if (isSupported) {
        startListening((finalTranscript) => {
          const digits = finalTranscript.replace(/\D/g, '');
          if (digits.length > 0) {
            setOtp(digits.slice(0, 4));
          }
        });
        setIsListening(true);
      }
    } else {
      setOtp('');
      setError('');
      setSuccess(false);
      setIsListening(false);
      if (recognitionListening) {
        stopListening();
      }
    }
  }, [isOpen, isSupported, startListening, stopListening, recognitionListening]);

  useEffect(() => {
    setIsListening(recognitionListening);
  }, [recognitionListening]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const modal = modalRef.current;
      if (!modal) return;

      const focusableElements = modal.querySelectorAll(
        'button, input, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      const trapFocus = (e) => {
        if (e.key !== 'Tab') return;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      };

      modal.addEventListener('keydown', trapFocus);
      return () => modal.removeEventListener('keydown', trapFocus);
    }
  }, [isOpen]);

  const handleClose = () => {
    if (recognitionListening) {
      stopListening();
    }
    onClose();
  };

  const handleSubmit = async () => {
    if (otp.length !== 4) {
      setError('Please enter a 4-digit OTP');
      return;
    }

    setError('');
    const result = await onSubmit(otp);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        handleClose();
      }, 2000);
    } else {
      setError(result.error || 'Invalid OTP. Please try again.');
      setOtp('');
    }
  };

  const currentDigits = interimTranscript.replace(/\D/g, '').slice(0, 4);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="otp-modal-title"
    >
      <div
        ref={modalRef}
        className="glass-card p-6 max-w-md w-full rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="otp-modal-title" className="text-xl font-semibold text-gray-100">
            Confirm Transaction
          </h2>
          <button
            ref={closeButtonRef}
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-navy-700 transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {transactionData && (
          <div className="mb-4 p-4 rounded-lg bg-navy-800/50 border border-navy-600">
            <p className="text-sm text-gray-300">
              Transfer ₹{transactionData.amount?.toLocaleString('en-IN')} to{' '}
              <span className="font-semibold text-teal-400">{transactionData.recipient}</span>
            </p>
          </div>
        )}

        <div className="mb-4">
          <p className="text-sm text-gray-300 mb-3">
            {isListening
              ? 'Say your one-time password or enter it below:'
              : 'Enter your one-time password:'}
          </p>

          {isListening && currentDigits && (
            <div className="mb-2 p-2 rounded-lg bg-teal-500/10 border border-teal-500/30">
              <p className="text-sm text-teal-400">Heard: {currentDigits}</p>
            </div>
          )}

          <input
            type="text"
            inputMode="numeric"
            maxLength="4"
            value={otp}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              setOtp(value);
              setError('');
            }}
            placeholder="1234"
            className="w-full px-4 py-3 text-center text-2xl tracking-widest rounded-lg glass-card border border-gray-600 focus:border-teal-500 focus:outline-none text-gray-100 placeholder-gray-500"
            aria-label="One-time password input"
            aria-describedby={error ? 'otp-error' : undefined}
            aria-invalid={!!error}
          />

          <p className="text-xs text-gray-500 mt-2 text-center">
            Demo OTP: 1234
          </p>
        </div>

        {error && (
          <div
            id="otp-error"
            className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-2"
            role="alert"
          >
            <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {success && (
          <div
            className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/30 flex items-start gap-2"
            role="status"
          >
            <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-400">Transaction confirmed successfully!</p>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleClose}
            className="flex-1 px-4 py-3 rounded-lg glass-card text-gray-300 font-medium hover:bg-navy-700 transition-all"
            disabled={success}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={otp.length !== 4 || success}
            className="flex-1 px-4 py-3 rounded-lg bg-gradient-accent text-white font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
