import React from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { GameProvider, useGame } from './contexts/GameContext';
import Dashboard from './pages/LearnPath';
import LessonPlayer from './pages/LessonPlayer';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import Vocab from './pages/Vocab';
import News from './pages/News';
import Practice from './pages/Practice';
import ChatAssistant from './pages/ChatAssistant';

// Route Guard Component
const ProtectedRoute = ({ children }: React.PropsWithChildren<{}>) => {
    const { isAuthenticated } = useGame();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <>{children}</>;
};

function App() {
  return (
    <GameProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/practice" element={
            <ProtectedRoute>
                <Practice />
            </ProtectedRoute>
          } />

          <Route path="/vocab" element={
            <ProtectedRoute>
                <Vocab />
            </ProtectedRoute>
          } />
          
          <Route path="/news" element={
            <ProtectedRoute>
                <News />
            </ProtectedRoute>
          } />

          <Route path="/assistant" element={
            <ProtectedRoute>
                <ChatAssistant />
            </ProtectedRoute>
          } />
          
          <Route path="/lesson/:lessonId" element={
            <ProtectedRoute>
                <LessonPlayer />
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
                <ProfilePage />
            </ProtectedRoute>
          } />
        </Routes>
      </HashRouter>
    </GameProvider>
  );
}

export default App;