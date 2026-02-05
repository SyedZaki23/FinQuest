import React from 'react';
import { Zap, Globe } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

const TopBar: React.FC = () => {
  const { progress, language, setLanguage } = useGame();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ur' : 'en');
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-psx-950/95 backdrop-blur-md border-b border-psx-800 z-50 h-16 flex items-center justify-between px-6 max-w-md mx-auto w-full shadow-lg">
      {/* Brand / User */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center text-psx-950 font-bold text-sm shadow shadow-gold-900/20">
            {progress.username ? progress.username[0].toUpperCase() : 'U'}
        </div>
        <div className="flex flex-col">
            <span className="text-white text-sm font-semibold leading-tight">{progress.username}</span>
            <span className="text-psx-300 text-[10px] tracking-wider uppercase">
                {language === 'ur' ? 'اسٹینڈرڈ اکاؤنٹ' : 'Standard Account'}
            </span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Language Toggle */}
        <button 
            onClick={toggleLanguage}
            className="flex items-center space-x-1.5 bg-psx-800/50 hover:bg-psx-800 px-3 py-1.5 rounded-lg border border-psx-700 transition-colors"
        >
            <Globe className="w-3.5 h-3.5 text-psx-200" />
            <span className="text-white text-xs font-bold font-sans">
                {language === 'en' ? 'EN' : 'اردو'}
            </span>
        </button>

        {/* Stats */}
        <div className="flex items-center space-x-2 bg-psx-900/50 px-3 py-1.5 rounded-lg border border-psx-800">
            <Zap className="w-4 h-4 text-gold-400 fill-gold-400" />
            <span className="text-gold-100 font-mono font-medium text-sm">{progress.totalXp}</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;