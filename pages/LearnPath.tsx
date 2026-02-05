import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, CheckCircle, Lock, ChevronRight, TrendingUp } from 'lucide-react';
import { CURRICULUM } from '../constants';
import { useGame } from '../contexts/GameContext';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { Unit } from '../types';

const Dashboard: React.FC = () => {
  const { progress, language, t } = useGame();
  const navigate = useNavigate();

  // Text alignment for Urdu
  const dir = language === 'ur' ? 'rtl' : 'ltr';
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const flexDir = language === 'ur' ? 'flex-row-reverse' : 'flex-row';
  const fontClass = language === 'ur' ? 'font-serif' : 'font-sans';

  const getDifficultyColor = (diff: string) => {
    switch(diff) {
        case 'Beginner': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
        case 'Intermediate': return 'bg-blue-100 text-blue-700 border-blue-200';
        case 'Advanced': return 'bg-purple-100 text-purple-700 border-purple-200';
        case 'Expert': return 'bg-amber-100 text-amber-700 border-amber-200';
        case 'Mastery': return 'bg-rose-100 text-rose-700 border-rose-200';
        default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (diff: string) => {
      if (language === 'en') return diff;
      switch(diff) {
        case 'Beginner': return 'ابتدائی';
        case 'Intermediate': return 'درمیانہ';
        case 'Advanced': return 'ایڈوانسڈ';
        case 'Expert': return 'ماہر';
        case 'Mastery': return 'استاد';
        default: return diff;
    }
  };

  // Group units by category (Level)
  const groupedUnits = CURRICULUM.reduce((acc, unit) => {
    if (!acc[unit.category]) {
      acc[unit.category] = [];
    }
    acc[unit.category].push(unit);
    return acc;
  }, {} as Record<string, Unit[]>);

  // Order of levels
  const levelOrder = ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Mastery'];

  return (
    <div className={`min-h-screen pb-24 pt-20 ${dir === 'rtl' ? 'font-serif' : ''}`}>
      <TopBar />
      
      <div className="p-6 max-w-md mx-auto relative">
        
        {/* Decorative background for header */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-psx-200/30 to-gold-200/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        {/* Dashboard Header */}
        <div className={`mb-8 ${textAlign} relative`}>
            <div className={`flex items-center gap-2 mb-1 ${flexDir} ${language === 'ur' ? 'justify-end' : ''}`}>
                <div className="bg-psx-100 p-1.5 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-psx-600" />
                </div>
                <h1 className="text-2xl font-bold text-psx-950">
                    {t('Learning Path', 'سیکھنے کا راستہ')}
                </h1>
            </div>
            <p className="text-gray-500 text-sm">
                {t('Master the PSX curriculum level by level.', 'PSX نصاب میں درجہ بہ درجہ مہارت حاصل کریں۔')}
            </p>
        </div>

        {/* Modules List - Grouped by Level */}
        <div className="space-y-10">
          {levelOrder.map((level) => {
             const units = groupedUnits[level];
             if (!units) return null;

             return (
               <div key={level} className="space-y-4">
                 <div className={`flex items-center gap-2 ${flexDir} ${language === 'ur' ? 'justify-start' : ''}`}>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${getDifficultyColor(level)}`}>
                      {getDifficultyLabel(level)}
                    </span>
                    <div className="h-px bg-gray-200 flex-1"></div>
                 </div>

                 <div className="space-y-6">
                    {units.map((unit) => {
                      // Calculate Unit Progress
                      const unitLessons = unit.lessons;
                      const unitCompleted = unitLessons.filter(l => progress.completedLessonIds.includes(l.id)).length;
                      const unitTotal = unitLessons.length;
                      const unitPercent = unitTotal > 0 ? (unitCompleted / unitTotal) * 100 : 0;
                      
                      // Simple lock logic: Generally unlock everything for exploration in this demo, 
                      // or implement strictly sequential logic. Let's keep it open for user experience unless needed.
                      const isLocked = false; 

                      return (
                          <div key={unit.id} className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${isLocked ? 'opacity-70 grayscale' : 'hover:shadow-lg'}`}>
                              {/* Unit Header */}
                              <div className="p-5 border-b border-gray-100/50 bg-gradient-to-b from-white/50 to-transparent">
                                  <div className={`flex justify-between items-start mb-2 ${flexDir}`}>
                                      <h2 className={`text-lg font-bold text-gray-900 ${textAlign} ${fontClass}`}>
                                          {t(unit.title, unit.titleUr || unit.title)}
                                      </h2>
                                      {isLocked && <Lock className="w-4 h-4 text-gray-400" />}
                                  </div>
                                  <p className={`text-xs text-gray-500 mt-1 ${textAlign} ${fontClass}`}>
                                      {t(unit.description, unit.descriptionUr || unit.description)}
                                  </p>
                                  
                                  {/* Progress Bar Line */}
                                  <div className="w-full bg-gray-100 h-1.5 mt-4 rounded-full overflow-hidden">
                                      <div 
                                          className={`bg-psx-600 h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(5,150,105,0.4)]`}
                                          style={{ width: `${unitPercent}%`, float: language === 'ur' ? 'right' : 'left' }}
                                      ></div>
                                  </div>
                              </div>

                              {/* Lesson List */}
                              {!isLocked && (
                                  <div className="divide-y divide-gray-100/50">
                                      {unit.lessons.map((lesson) => {
                                          const isDone = progress.completedLessonIds.includes(lesson.id);
                                          return (
                                              <button
                                                  key={lesson.id}
                                                  onClick={() => navigate(`/lesson/${lesson.id}`)}
                                                  className={`w-full p-4 flex items-center justify-between hover:bg-white/50 transition-colors group ${flexDir}`}
                                              >
                                                  <div className={`flex items-center space-x-3 ${flexDir} gap-3`}>
                                                      <div className={`w-9 h-9 rounded-full flex items-center justify-center border shadow-sm transition-all shrink-0
                                                          ${isDone 
                                                              ? 'bg-psx-50 border-psx-200 text-psx-600' 
                                                              : 'bg-white border-gray-100 text-gray-400 group-hover:border-psx-200 group-hover:scale-105'}
                                                      `}>
                                                          {isDone ? <CheckCircle className="w-5 h-5" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
                                                      </div>
                                                      <div className={`${textAlign} flex-1`}>
                                                          <div className={`flex items-center gap-2 mb-0.5 ${flexDir}`}>
                                                              <span className={`text-sm font-semibold ${isDone ? 'text-gray-800' : 'text-gray-600 group-hover:text-gray-900'} ${fontClass}`}>
                                                                  {t(lesson.title, lesson.titleUr || lesson.title)}
                                                              </span>
                                                          </div>
                                                          <div className={`flex items-center gap-2 ${flexDir}`}>
                                                              <span className="text-[10px] text-gray-400 font-medium">
                                                                  {lesson.xpReward} XP
                                                              </span>
                                                          </div>
                                                      </div>
                                                  </div>
                                                  <ChevronRight className={`w-4 h-4 text-gray-300 group-hover:text-psx-500 transition-colors ${language === 'ur' ? 'rotate-180' : ''}`} />
                                              </button>
                                          );
                                      })}
                                  </div>
                              )}
                          </div>
                      );
                    })}
                 </div>
               </div>
             );
          })}
        </div>

      </div>
      <BottomNav />
    </div>
  );
};

export default Dashboard;