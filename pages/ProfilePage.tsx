import React from 'react';
import { User, Settings, LogOut, Bell, Shield, ChevronRight, Globe, Moon } from 'lucide-react';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { useGame } from '../contexts/GameContext';

const ProfilePage: React.FC = () => {
  const { progress, logout, t, language, setLanguage } = useGame();

  const flexDir = language === 'ur' ? 'flex-row-reverse' : 'flex-row';
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const fontClass = language === 'ur' ? 'font-serif' : 'font-sans';
  const arrowRotate = language === 'ur' ? 'rotate-180' : '';

  const SettingItem = ({ icon: Icon, label, value, onClick, color = 'text-gray-600' }: any) => (
    <button 
        onClick={onClick}
        className={`w-full p-4 flex items-center justify-between hover:bg-white/50 transition-colors ${flexDir}`}
    >
        <div className={`flex items-center gap-3 ${flexDir}`}>
            <div className={`w-9 h-9 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm ${color}`}>
                <Icon className="w-4.5 h-4.5" />
            </div>
            <span className={`text-sm font-semibold text-gray-800 ${fontClass}`}>{label}</span>
        </div>
        <div className={`flex items-center gap-2 ${flexDir}`}>
            {value && <span className="text-xs text-psx-600 font-bold bg-psx-50 px-2 py-1 rounded-md">{value}</span>}
            <ChevronRight className={`w-4 h-4 text-gray-300 ${arrowRotate}`} />
        </div>
    </button>
  );

  return (
    <div className="min-h-screen pb-24 pt-20">
      <TopBar />
      
      <div className="p-6 max-w-md mx-auto relative">
        <div className="absolute top-10 left-10 w-full h-64 bg-gradient-to-tr from-gold-200/20 to-psx-200/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <h1 className={`text-2xl font-bold text-psx-950 mb-6 ${textAlign} ${fontClass}`}>
            {t('Account Settings', 'اکاؤنٹ کی ترتیبات')}
        </h1>

        {/* Profile Card */}
        <div className="glass-card p-6 rounded-2xl mb-8 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-psx-50 to-transparent -z-10"></div>
            
            <div className="w-24 h-24 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-xl shadow-gold-500/30 mb-4 border-4 border-white">
                {progress.username ? progress.username[0].toUpperCase() : 'U'}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{progress.username}</h2>
            
            <div className="flex items-center gap-2 mt-3">
                <span className="bg-psx-100 text-psx-700 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-psx-200">
                    {progress.currentLeague} League
                </span>
                <span className="text-gray-300 text-xs">•</span>
                <span className="text-gray-600 text-xs font-semibold">{progress.totalXp} XP</span>
            </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
            
            {/* Preferences */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className={`bg-gray-50/50 px-5 py-3 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-widest ${textAlign}`}>
                    {t('Preferences', 'ترجیحات')}
                </div>
                <div className="divide-y divide-gray-100/50">
                    <SettingItem 
                        icon={Globe} 
                        label={t('Language', 'زبان')} 
                        value={language === 'en' ? 'English' : 'اردو'} 
                        onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
                        color="text-blue-500"
                    />
                    <SettingItem 
                        icon={Bell} 
                        label={t('Notifications', 'نوٹیفیکیشنز')} 
                        value="On" 
                        color="text-amber-500"
                    />
                    <SettingItem 
                        icon={Moon} 
                        label={t('Dark Mode', 'ڈارک موڈ')} 
                        value="Off" 
                        color="text-purple-500"
                    />
                </div>
            </div>

            {/* Account */}
            <div className="glass-card rounded-2xl overflow-hidden">
                <div className={`bg-gray-50/50 px-5 py-3 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-widest ${textAlign}`}>
                    {t('Account', 'اکاؤنٹ')}
                </div>
                <div className="divide-y divide-gray-100/50">
                    <SettingItem 
                        icon={User} 
                        label={t('Edit Profile', 'پروفائل میں ترمیم کریں')} 
                        color="text-psx-600"
                    />
                    <SettingItem 
                        icon={Shield} 
                        label={t('Privacy & Security', 'پرائیویسی اور سیکیورٹی')} 
                        color="text-emerald-500"
                    />
                </div>
            </div>

            {/* Logout */}
            <button 
                onClick={logout}
                className="w-full glass-card border border-red-100 text-red-600 font-bold py-4 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
                <LogOut className="w-5 h-5" />
                <span>{t('Sign Out', 'سائن آؤٹ')}</span>
            </button>

            <div className="text-center text-xs text-gray-400 pb-4 pt-2">
                FinQuest v1.2.0 • Build 2024
            </div>

        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default ProfilePage;