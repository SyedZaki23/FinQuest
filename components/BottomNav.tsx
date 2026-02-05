import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookA, Newspaper, Dumbbell, User, MessageSquareText } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

const BottomNav: React.FC = () => {
  const { t } = useGame();

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Modules', labelUr: 'اسباق' },
    { to: '/practice', icon: Dumbbell, label: 'Drill', labelUr: 'مشق' },
    { to: '/assistant', icon: MessageSquareText, label: 'Assistant', labelUr: 'معاون' },
    { to: '/news', icon: Newspaper, label: 'News', labelUr: 'خبریں' },
    { to: '/profile', icon: User, label: 'Profile', labelUr: 'پروفائل' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-nav h-20 pb-4 z-50 max-w-md mx-auto w-full shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between px-6 items-center h-full">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center p-2 rounded-xl transition-all min-w-[3.5rem] group ${
                isActive ? 'text-psx-700 bg-psx-50' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon 
                    className={`w-6 h-6 mb-1 transition-transform group-active:scale-95 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} 
                />
                <span className={`text-[9px] font-medium tracking-wide ${isActive ? 'font-bold' : ''}`}>
                    {t(item.label, item.labelUr)}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;