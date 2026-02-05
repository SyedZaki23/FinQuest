import React, { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { useGame } from '../contexts/GameContext';
import { VOCAB_DATA } from '../constants';

const Vocab: React.FC = () => {
  const { t, language } = useGame();
  const [searchTerm, setSearchTerm] = useState('');

  // Helpers for Urdu layout
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const flexDir = language === 'ur' ? 'flex-row-reverse' : 'flex-row';
  const fontClass = language === 'ur' ? 'font-serif' : 'font-sans';

  const filteredData = VOCAB_DATA.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`min-h-screen pb-24 pt-20`}>
      <TopBar />
      
      <div className="p-6 max-w-md mx-auto relative">
        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-psx-200/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className={`mb-6 ${textAlign}`}>
          <div className={`flex items-center gap-2 mb-1 ${flexDir} ${language === 'ur' ? 'justify-end' : ''}`}>
             <BookOpen className="w-5 h-5 text-psx-600" />
             <h1 className="text-2xl font-bold text-psx-950">{t('Market Glossary', 'مارکیٹ لغت')}</h1>
          </div>
          <p className="text-gray-500 text-sm">{t('Key terms you need to know.', 'اہم اصطلاحات جو آپ کو جاننے کی ضرورت ہے۔')}</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6 group">
          <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors ${searchTerm ? 'text-psx-500' : 'text-gray-400'}`}>
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white/80 backdrop-blur-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-psx-500/20 focus:border-psx-500 sm:text-sm shadow-sm transition-all text-gray-900"
            placeholder={t('Search terms...', 'الفاظ تلاش کریں...')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* List */}
        <div className="space-y-4">
          {filteredData.map((item) => (
            <div key={item.id} className="glass-card p-5 rounded-2xl hover:border-psx-300 transition-colors group">
              <div className={`flex justify-between items-start mb-2 ${flexDir}`}>
                <h3 className={`text-lg font-bold text-psx-900 group-hover:text-psx-700 transition-colors ${fontClass}`}>{t(item.term, item.termUr)}</h3>
                <span className="text-[10px] bg-white border border-gray-100 text-gray-500 px-2 py-1 rounded-full uppercase tracking-wider font-sans shadow-sm">
                  {item.category}
                </span>
              </div>
              <p className={`text-gray-600 text-sm leading-relaxed ${textAlign} ${fontClass}`}>
                {t(item.definition, item.definitionUr)}
              </p>
            </div>
          ))}
          
          {filteredData.length === 0 && (
            <div className="text-center py-12 text-gray-400 glass-card rounded-xl border-dashed">
              <p>{t('No terms found.', 'کوئی اصطلاح نہیں ملی۔')}</p>
            </div>
          )}
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Vocab;