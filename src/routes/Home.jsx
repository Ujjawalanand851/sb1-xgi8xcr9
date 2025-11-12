import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Topbar from '../components/Topbar';
import Sidebar from '../components/Sidebar/Sidebar';
import Conversation from '../components/Chat/Conversation';
import VoicePanel from '../components/VoicePanel/VoicePanel';
import OTPModal from '../components/OTPModal/OTPModal';
import RightPanel from '../components/RightPanel';
import { useLocalSessions } from '../hooks/useLocalSessions';
import { command, confirmOtp } from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem('voicebank_token'));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [pendingTransaction, setPendingTransaction] = useState(null);
  const [logs, setLogs] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    sessions,
    currentSession,
    currentSessionId,
    createSession,
    updateSession,
    deleteSession,
    loadSession,
    addMessage,
  } = useLocalSessions();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (!currentSessionId) {
      const newSession = createSession('New Conversation');
      addLog('INFO', `Created new session: ${newSession.id}`);
    }
  }, [token, currentSessionId, navigate, createSession]);

  const addLog = useCallback((level, message) => {
    const newLog = {
      id: 'log-' + Date.now() + Math.random(),
      level,
      message,
      timestamp: new Date().toISOString(),
    };
    setLogs((prev) => [...prev.slice(-9), newLog]);
    console.log(`[${level}] ${message}`);
  }, []);

  const handleCommand = async (text, speakFunction) => {
    if (!currentSessionId || isProcessing) return;

    setIsProcessing(true);
    addLog('INFO', `User command: ${text}`);

    const userMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    addMessage(currentSessionId, userMessage);

    const processingMessage = {
      id: 'msg-processing-' + Date.now(),
      role: 'assistant',
      text: '',
      isProcessing: true,
      timestamp: new Date().toISOString(),
    };

    addMessage(currentSessionId, processingMessage);

    try {
      const response = await command(token, text);
      addLog('INFO', `Command processed: ${response.intent || 'unknown'}`);

      const assistantMessage = {
        id: 'msg-' + Date.now(),
        role: 'assistant',
        text: response.reply,
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = currentSession.messages.filter(
        (m) => m.id !== processingMessage.id
      );
      updateSession(currentSessionId, {
        messages: [...updatedMessages, assistantMessage],
      });

      if (response.requireOtp) {
        addLog('WARN', 'OTP required for transaction');
        setPendingTransaction(response.entities);
        setOtpModalOpen(true);
      }

      if (speakFunction) {
        try {
          await speakFunction(response.reply);
          addLog('INFO', 'TTS playback completed');
        } catch (error) {
          addLog('ERROR', `TTS error: ${error.message}`);
        }
      }
    } catch (error) {
      addLog('ERROR', `Command failed: ${error.message}`);

      const errorMessage = {
        id: 'msg-' + Date.now(),
        role: 'assistant',
        text: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = currentSession.messages.filter(
        (m) => m.id !== processingMessage.id
      );
      updateSession(currentSessionId, {
        messages: [...updatedMessages, errorMessage],
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOtpSubmit = async (otp) => {
    addLog('INFO', `OTP submission attempt: ${otp}`);

    try {
      const result = await confirmOtp(token, otp, pendingTransaction);

      if (result.success) {
        addLog('INFO', `Transaction confirmed: ${result.transactionId}`);

        const confirmMessage = {
          id: 'msg-' + Date.now(),
          role: 'assistant',
          text: result.message,
          timestamp: new Date().toISOString(),
        };

        addMessage(currentSessionId, confirmMessage);

        return { success: true };
      } else {
        addLog('WARN', 'OTP verification failed');
        return { success: false, error: result.error };
      }
    } catch (error) {
      addLog('ERROR', `OTP confirmation error: ${error.message}`);
      return { success: false, error: 'An error occurred. Please try again.' };
    }
  };

  const handleNewSession = () => {
    const newSession = createSession('New Conversation');
    addLog('INFO', `Created new session: ${newSession.id}`);
    setIsSidebarOpen(false);
  };

  const handleSelectSession = (sessionId) => {
    loadSession(sessionId);
    addLog('INFO', `Loaded session: ${sessionId}`);
    setIsSidebarOpen(false);
  };

  const handleClearLogs = () => {
    setLogs([]);
    addLog('INFO', 'Logs cleared');
  };

  if (!token) return null;

  return (
    <div className="h-screen flex flex-col bg-navy-950">
      <Topbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex-1 flex overflow-hidden mt-16">
        <Sidebar
          sessions={sessions}
          currentSessionId={currentSessionId}
          onNewSession={handleNewSession}
          onSelectSession={handleSelectSession}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 flex flex-col overflow-hidden">
          <Conversation messages={currentSession?.messages || []} />
          <div className="p-4">
            <VoicePanel onCommand={handleCommand} disabled={isProcessing} />
          </div>
        </main>

        <div className="hidden xl:block">
          <RightPanel logs={logs} onClearLogs={handleClearLogs} />
        </div>
      </div>

      <OTPModal
        isOpen={otpModalOpen}
        onClose={() => setOtpModalOpen(false)}
        onSubmit={handleOtpSubmit}
        transactionData={pendingTransaction}
      />
    </div>
  );
}
