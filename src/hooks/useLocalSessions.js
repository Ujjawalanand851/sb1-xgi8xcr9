import { useState, useEffect, useCallback, useRef } from 'react';

const SESSIONS_KEY = 'voicebank_sessions';
const CURRENT_SESSION_KEY = 'voicebank_current_session';

function loadSessions() {
  try {
    const stored = localStorage.getItem(SESSIONS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading sessions:', error);
    return [];
  }
}

function loadCurrentSessionId() {
  try {
    return localStorage.getItem(CURRENT_SESSION_KEY);
  } catch (error) {
    console.error('Error loading current session ID:', error);
    return null;
  }
}

function saveSessions(sessions) {
  try {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch (error) {
    console.error('Error saving sessions:', error);
  }
}

function saveCurrentSessionId(id) {
  try {
    if (id) {
      localStorage.setItem(CURRENT_SESSION_KEY, id);
    } else {
      localStorage.removeItem(CURRENT_SESSION_KEY);
    }
  } catch (error) {
    console.error('Error saving current session ID:', error);
  }
}

export function useLocalSessions() {
  const [sessions, setSessions] = useState(loadSessions);
  const [currentSessionId, setCurrentSessionId] = useState(loadCurrentSessionId);
  const saveTimeoutRef = useRef(null);

  const debouncedSave = useCallback((updatedSessions) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      saveSessions(updatedSessions);
    }, 500);
  }, []);

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  const createSession = useCallback(
    (title = 'New Conversation') => {
      const newSession = {
        id: 'session-' + Date.now(),
        title,
        messages: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updatedSessions = [newSession, ...sessions];
      setSessions(updatedSessions);
      setCurrentSessionId(newSession.id);
      saveCurrentSessionId(newSession.id);
      debouncedSave(updatedSessions);

      return newSession;
    },
    [sessions, debouncedSave]
  );

  const updateSession = useCallback(
    (sessionId, updates) => {
      const updatedSessions = sessions.map((session) =>
        session.id === sessionId
          ? { ...session, ...updates, updatedAt: new Date().toISOString() }
          : session
      );
      setSessions(updatedSessions);
      debouncedSave(updatedSessions);
    },
    [sessions, debouncedSave]
  );

  const deleteSession = useCallback(
    (sessionId) => {
      const updatedSessions = sessions.filter((session) => session.id !== sessionId);
      setSessions(updatedSessions);
      if (currentSessionId === sessionId) {
        setCurrentSessionId(null);
        saveCurrentSessionId(null);
      }
      saveSessions(updatedSessions);
    },
    [sessions, currentSessionId]
  );

  const loadSession = useCallback((sessionId) => {
    setCurrentSessionId(sessionId);
    saveCurrentSessionId(sessionId);
  }, []);

  const addMessage = useCallback(
    (sessionId, message) => {
      const updatedSessions = sessions.map((session) => {
        if (session.id === sessionId) {
          return {
            ...session,
            messages: [...session.messages, message],
            updatedAt: new Date().toISOString(),
          };
        }
        return session;
      });
      setSessions(updatedSessions);
      debouncedSave(updatedSessions);
    },
    [sessions, debouncedSave]
  );

  const currentSession = sessions.find((s) => s.id === currentSessionId);

  return {
    sessions,
    currentSession,
    currentSessionId,
    createSession,
    updateSession,
    deleteSession,
    loadSession,
    addMessage,
  };
}
