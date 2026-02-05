import React, { useState, useMemo, useEffect } from 'react';
import { Clock, ExternalLink, Newspaper, Search, Loader2, Filter, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { useGame } from '../contexts/GameContext';
import { NEWS_DATA } from '../constants';
import { fetchLiveNews } from '../services/geminiService';
import { NewsItem } from '../types';

const News: React.FC = () => {
  const { t, language } = useGame();

  // News Feed State
  const [fetchedNews, setFetchedNews] = useState<NewsItem[]>([]);
  const [isNewsLoading, setIsNewsLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('All');
  const [selectedDateRange, setSelectedDateRange] = useState<string>('All');

  // Helpers for Urdu layout
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const flexDir = language === 'ur' ? 'flex-row-reverse' : 'flex-row';
  const fontClass = language === 'ur' ? 'font-serif' : 'font-sans';

  // Fetch live news automatically on mount
  useEffect(() => {
    handleFetchLiveNews();
  }, []);

  const handleFetchLiveNews = async () => {
    setIsNewsLoading(true);
    const liveItems = await fetchLiveNews();
    if (liveItems && liveItems.length > 0) {
      setFetchedNews(liveItems);
    }
    setIsNewsLoading(false);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  // Combine Static and Fetched News
  // We prioritize fetched (live) news at the top
  const allNews = useMemo(() => {
    return [...fetchedNews, ...NEWS_DATA];
  }, [fetchedNews]);

  // Derived Filters
  const sources = useMemo(() => {
    const unique = new Set(allNews.map(n => n.source));
    return ['All', ...Array.from(unique)];
  }, [allNews]);

  // Filtering Logic
  const filteredNews = useMemo(() => {
    return allNews.filter(item => {
      // 1. Search Term
      const matchesSearch = 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.summary.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 2. Source Filter
      const matchesSource = selectedSource === 'All' || item.source === selectedSource;

      // 3. Date Filter (Simple heuristic for demo)
      let matchesDate = true;
      if (selectedDateRange !== 'All') {
        const lowerDate = item.date.toLowerCase();
        if (selectedDateRange === '24h') {
          matchesDate = lowerDate.includes('hour') || lowerDate.includes('minute') || lowerDate.includes('today') || lowerDate.includes('ago');
        } else if (selectedDateRange === 'week') {
           matchesDate = lowerDate.includes('day') || lowerDate.includes('hour') || lowerDate.includes('today') || lowerDate.includes('ago');
        }
      }

      return matchesSearch && matchesSource && matchesDate;
    });
  }, [allNews, searchTerm, selectedSource, selectedDateRange]);

  return (
    <div className={`min-h-screen pb-24 pt-20`}>
      <TopBar />
      
      <div className="p-6 max-w-md mx-auto relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-200/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className={`mb-6 ${textAlign}`}>
          <div className={`flex items-center gap-2 mb-1 ${flexDir} ${language === 'ur' ? 'justify-end' : ''}`}>
             <Newspaper className="w-5 h-5 text-psx-600" />
             <h1 className="text-2xl font-bold text-psx-950">{t('Market Pulse', 'مارکیٹ پلس')}</h1>
          </div>
          <p className="text-gray-500 text-sm">{t('Real-time updates & trends.', 'ریئل ٹائم اپ ڈیٹس اور رجحانات۔')}</p>
        </div>

        {/* Filters and Controls */}
        <div className="mb-6 space-y-3">
            {/* Search and Refresh */}
            <div className="flex gap-2">
                <div className="relative flex-1">
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                         <Search className="h-4 w-4 text-gray-400" />
                     </div>
                     <input
                         type="text"
                         className="block w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl bg-white/80 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-psx-500/20 focus:border-psx-500"
                         placeholder={t('Search news...', 'خبریں تلاش کریں...')}
                         value={searchTerm}
                         onChange={(e) => setSearchTerm(e.target.value)}
                     />
                </div>
                <button 
                    onClick={handleFetchLiveNews}
                    disabled={isNewsLoading}
                    className="bg-psx-50 text-psx-700 border border-psx-200 px-3 rounded-xl flex items-center justify-center hover:bg-psx-100 transition-colors disabled:opacity-50"
                >
                    <RefreshCw className={`w-5 h-5 ${isNewsLoading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Dropdown Filters */}
            <div className={`flex gap-2 overflow-x-auto pb-1 ${flexDir}`}>
                <div className="relative min-w-[120px]">
                    <select
                        value={selectedSource}
                        onChange={(e) => setSelectedSource(e.target.value)}
                        className="w-full appearance-none bg-white border border-gray-200 text-gray-700 text-xs font-bold py-2 pl-3 pr-8 rounded-lg focus:outline-none focus:border-psx-500"
                    >
                        {sources.map(src => (
                            <option key={src} value={src}>{src}</option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <Filter className="h-3 w-3" />
                    </div>
                </div>

                <div className="relative min-w-[120px]">
                    <select
                        value={selectedDateRange}
                        onChange={(e) => setSelectedDateRange(e.target.value)}
                        className="w-full appearance-none bg-white border border-gray-200 text-gray-700 text-xs font-bold py-2 pl-3 pr-8 rounded-lg focus:outline-none focus:border-psx-500"
                    >
                        <option value="All">{t('Any Time', 'کسی بھی وقت')}</option>
                        <option value="24h">{t('Last 24 Hours', 'پچھلے 24 گھنٹے')}</option>
                        <option value="week">{t('This Week', 'اس ہفتے')}</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                        <Clock className="h-3 w-3" />
                    </div>
                </div>
            </div>
        </div>

        {/* News Feed List */}
        <div className="space-y-4">
          <div className={`flex items-center justify-between ${flexDir}`}>
             <h3 className={`text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center justify-between ${flexDir}`}>
                 <span>{t('Headlines', 'شہ سرخیاں')}</span>
             </h3>
             {isNewsLoading && <span className="text-xs text-psx-600 animate-pulse font-medium">{t('Updating...', 'اپ ڈیٹ ہو رہا ہے...')}</span>}
          </div>
          
          <div className="flex justify-end">
              <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500">{filteredNews.length} Stories</span>
          </div>

          {filteredNews.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                  {isNewsLoading ? (
                      <div className="flex flex-col items-center">
                          <Loader2 className="w-6 h-6 animate-spin mb-2" />
                          <p>Fetching latest updates...</p>
                      </div>
                  ) : (
                      <p>{t('No news found matching filters.', 'فلٹرز سے مطابقت رکھنے والی کوئی خبر نہیں ملی۔')}</p>
                  )}
              </div>
          )}

          {filteredNews.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div 
                key={item.id} 
                onClick={() => toggleExpand(item.id)}
                className={`glass-card p-5 rounded-2xl transition-all duration-300 animate-fade-in border-l-4 border-l-psx-500 cursor-pointer ${isExpanded ? 'bg-white shadow-lg scale-[1.02]' : 'hover:bg-white/90'}`}
              >
                <div className={`flex items-center gap-2 mb-3 text-xs text-gray-400 ${flexDir}`}>
                  <span className="font-bold text-psx-700 bg-psx-50 border border-psx-100 px-2 py-0.5 rounded uppercase tracking-wider">
                      {item.source}
                  </span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{item.date}</span>
                  </div>
                </div>
                
                <h3 className={`text-lg font-bold text-gray-900 mb-2 leading-tight ${textAlign} ${fontClass}`}>
                  {t(item.title, item.titleUr || item.title)}
                </h3>
                
                <p className={`text-gray-600 text-sm leading-relaxed mb-2 transition-all duration-300 ${textAlign} ${fontClass} ${isExpanded ? '' : 'line-clamp-2'}`}>
                  {t(item.summary, item.summaryUr || item.summary)}
                </p>

                {/* Expanded Content Area */}
                <div className={`transition-all duration-300 overflow-hidden ${isExpanded ? 'max-h-24 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                   <div className={`flex ${language === 'ur' ? 'justify-start' : 'justify-end'} pt-2 border-t border-gray-100`}>
                       {item.url ? (
                           <a 
                             href={item.url}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="bg-psx-600 text-white px-4 py-2 rounded-lg text-xs font-bold uppercase flex items-center gap-2 hover:bg-psx-700 transition-colors shadow-sm"
                             onClick={(e) => e.stopPropagation()}
                           >
                              {t('Read Full Story', 'پوری خبر پڑھیں')} 
                              <ExternalLink className={`w-3 h-3 transition-transform ${language === 'ur' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                           </a>
                       ) : (
                            <span className="text-gray-400 text-xs italic">
                                {t('Source Unavailable', 'ذریعہ دستیاب نہیں')}
                            </span>
                       )}
                   </div>
                </div>

                {/* Expansion Indicator */}
                <div className="flex justify-center mt-2 opacity-50">
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-300" /> : <ChevronDown className="w-4 h-4 text-gray-300" />}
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

export default News;