import React, { createContext, useContext, useState, useEffect, PropsWithChildren } from 'react';
import { UserProgress } from '../types';

type Language = 'en' | 'ur';

interface GameContextType {
  progress: UserProgress; // Acts as the current authenticated user session
  completeLesson: (lessonId: string, xp: number) => void;
  
  // Auth Methods
  login: (email: string, pass: string, rememberMe: boolean) => boolean;
  register: (username: string, email: string, pass: string) => boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  
  isAuthenticated: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (en: string, ur: string) => string;
}

// Default empty state for when no user is logged in
const guestUser: UserProgress = {
  id: 'guest',
  email: '',
  username: '',
  totalXp: 0,
  streakDays: 0,
  completedLessonIds: [],
  lastActiveDate: new Date().toISOString(),
  currentLeague: 'Bronze',
};

const USERS_DB_KEY = 'finquest_db_users_v1';
const SESSION_KEY = 'finquest_session_v1';
const LANG_KEY = 'finquest_lang';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: PropsWithChildren<{}>) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem(LANG_KEY) as Language) || 'en';
  });

  // 1. DATABASE: Load all registered users from LocalStorage
  const [users, setUsers] = useState<UserProgress[]>(() => {
    try {
      const saved = localStorage.getItem(USERS_DB_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("DB Load Error", e);
      return [];
    }
  });

  // 2. SESSION: Initialize session from either LocalStorage (Remember Me) or SessionStorage (Tab only)
  // We also track *where* the session came from so we know where to save updates.
  const [sessionType, setSessionType] = useState<'local' | 'session' | 'none'>('none');
  
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      // Check "Remember Me" storage first
      const local = localStorage.getItem(SESSION_KEY);
      if (local) {
        setSessionType('local');
        return JSON.parse(local);
      }

      // Check "Tab Only" storage second
      const session = sessionStorage.getItem(SESSION_KEY);
      if (session) {
        setSessionType('session');
        return JSON.parse(session);
      }

      return guestUser;
    } catch (e) {
      return guestUser;
    }
  });

  // Effect: Sync Users DB to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  }, [users]);

  // Effect: Sync Current Session to the correct storage whenever progress changes
  useEffect(() => {
    if (progress.email) {
      const data = JSON.stringify(progress);
      if (sessionType === 'local') {
        localStorage.setItem(SESSION_KEY, data);
        sessionStorage.removeItem(SESSION_KEY); // Clean up overlap
      } else if (sessionType === 'session') {
        sessionStorage.setItem(SESSION_KEY, data);
        localStorage.removeItem(SESSION_KEY); // Clean up overlap
      }
    } else {
      // If logged out, clear both
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    }
  }, [progress, sessionType]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANG_KEY, lang);
  };

  const register = (username: string, email: string, pass: string): boolean => {
    if (users.some(u => u.email === email)) {
      return false; // User exists
    }

    const newUser: UserProgress = {
      ...guestUser,
      id: email, // Simple ID strategy
      username,
      email,
      password: pass, // In a real app, hash this!
      lastActiveDate: new Date().toISOString()
    };

    // Save to DB
    setUsers(prev => [...prev, newUser]);
    
    // Auto-login (default to persistent for better UX on mobile/PWA)
    setSessionType('local');
    setProgress(newUser);
    return true;
  };

  const login = (email: string, pass: string, rememberMe: boolean): boolean => {
    // Look up in DB
    const user = users.find(u => u.email === email && u.password === pass);
    
    if (user) {
      setSessionType(rememberMe ? 'local' : 'session');
      setProgress(user);
      return true;
    }
    return false;
  };

  const loginWithGoogle = async (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const googleEmail = "user@gmail.com";
        const existingUser = users.find(u => u.email === googleEmail);
        
        // Google logins usually imply persistent sessions
        setSessionType('local');

        if (existingUser) {
          setProgress(existingUser);
        } else {
          const newUser: UserProgress = {
            ...guestUser,
            id: googleEmail,
            email: googleEmail,
            username: "Google User",
            isGoogle: true,
            lastActiveDate: new Date().toISOString()
          };
          setUsers(prev => [...prev, newUser]);
          setProgress(newUser);
        }
        resolve();
      }, 1500);
    });
  };

  const logout = () => {
    setSessionType('none');
    setProgress(guestUser);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  };

  const completeLesson = (lessonId: string, xp: number) => {
    if (!progress.email) return; // Guard for guest

    const newProgress = {
      ...progress,
      totalXp: progress.completedLessonIds.includes(lessonId) ? progress.totalXp : progress.totalXp + xp,
      completedLessonIds: progress.completedLessonIds.includes(lessonId) 
        ? progress.completedLessonIds 
        : [...progress.completedLessonIds, lessonId],
      lastActiveDate: new Date().toISOString()
    };

    // 1. Update Session State (triggers the Session Effect)
    setProgress(newProgress);
    
    // 2. Update the "Database" (triggers the DB Effect)
    setUsers(prevUsers => prevUsers.map(u => u.id === progress.id ? newProgress : u));
  };

  const t = (en: string, ur: string) => {
    return language === 'ur' ? ur : en;
  };

  const isAuthenticated = !!progress.email;

  return (
    <GameContext.Provider value={{ 
      progress, 
      completeLesson, 
      login,
      register,
      loginWithGoogle,
      logout,
      isAuthenticated,
      language,
      setLanguage,
      t
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};