import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, RefreshCw, Sparkles, Clock, ChevronRight } from 'lucide-react';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { useGame } from '../contexts/GameContext';
import { createChatSession, Chat } from '../services/geminiService';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

const ChatAssistant: React.FC = () => {
  const { t, language } = useGame();
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Helpers for Urdu layout
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const flexDir = language === 'ur' ? 'flex-row-reverse' : 'flex-row';
  const fontClass = language === 'ur' ? 'font-serif' : 'font-sans';

  // Suggestions for quick start
  const suggestions = [
    { en: "What is the KSE-100 index?", ur: "KSE-100 انڈیکس کیا ہے؟" },
    { en: "Explain Dividends simply", ur: "منافع کی سادہ وضاحت کریں" },
    { en: "How do I start trading?", ur: "میں ٹریڈنگ کیسے شروع کروں؟" },
    { en: "What is a Bear Market?", ur: "بیئر مارکیٹ کیا ہے؟" }
  ];

  // Initialize Chat
  useEffect(() => {
    initChat();
  }, [language]);

  const initChat = () => {
    const session = createChatSession();
    setChatSession(session);
    
    // Add initial greeting
    setMessages([{
      id: 'init',
      role: 'model',
      text: language === 'ur' 
        ? "اسلام علیکم! میں آپ کا FinQuest AI ساتھی ہوں۔ میں پاکستان اسٹاک ایکسچینج کو سمجھنے میں آپ کی مدد کر سکتا ہوں۔ ہم کہاں سے شروع کریں؟"
        : "Hello! I'm your FinQuest AI companion. I can help you navigate the Pakistan Stock Exchange. Where would you like to start?",
      timestamp: new Date()
    }]);
  };

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Client-side cleanup to ensure plain text
  const cleanResponseText = (text: string) => {
    if (!text) return "";
    return text
      .replace(/\*\*/g, '')       // Remove bold markdown
      .replace(/\*/g, '')         // Remove italics/bullets
      .replace(/#{1,6}\s/g, '')   // Remove headers
      .replace(/`/g, '')          // Remove code ticks
      .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Replace links with just text
      .trim();
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || !chatSession) return;

    // Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send to Gemini
      const result = await chatSession.sendMessage({ message: textToSend });
      const rawText = result.text || (language === 'ur' ? "معاف کیجئے گا، میں سمجھ نہیں سکا۔" : "I'm sorry, I didn't catch that.");
      const cleanText = cleanResponseText(rawText);

      // Add Model Message
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: cleanText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error("Chat Error", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: language === 'ur' 
          ? "معذرت، مجھے جڑنے میں دشواری ہو رہی ہے۔ براہ کرم دوبارہ کوشش کریں۔"
          : "Sorry, I'm having trouble connecting right now. Please check your internet.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputValue);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 pt-16 flex flex-col">
      <TopBar />
      
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 max-w-md mx-auto w-full relative">
        {/* Background Decorative */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
             <div className="absolute top-20 right-[-10%] w-72 h-72 bg-psx-100/40 rounded-full blur-3xl"></div>
             <div className="absolute bottom-40 left-[-10%] w-72 h-72 bg-gold-100/40 rounded-full blur-3xl"></div>
        </div>

        <div className="space-y-6 pb-24">
            {/* Timestamp for session */}
            <div className="flex justify-center my-4">
                <span className="text-[10px] text-gray-400 font-medium bg-gray-100/80 px-3 py-1 rounded-full backdrop-blur-sm">
                    {new Date().toLocaleDateString(undefined, { weekday: 'long', hour: 'numeric', minute: 'numeric' })}
                </span>
            </div>

            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              const showAvatar = !isUser && (idx === 0 || messages[idx - 1].role === 'user');

              return (
                <div 
                    key={msg.id} 
                    className={`flex gap-3 max-w-[95%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'} animate-fade-in group`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm transition-opacity duration-200
                      ${isUser ? 'hidden' : (showAvatar ? 'opacity-100' : 'opacity-0')}
                      bg-white border border-gray-100 text-gold-500`}
                  >
                      <Bot className="w-5 h-5" />
                  </div>

                  {/* Bubble */}
                  <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                      <div className={`px-5 py-3.5 shadow-sm text-[15px] leading-relaxed ${fontClass} whitespace-pre-wrap transition-all duration-200
                          ${isUser 
                              ? 'bg-psx-600 text-white rounded-2xl rounded-tr-sm hover:bg-psx-700' 
                              : 'bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-sm hover:shadow-md'
                          }`}
                      >
                          {msg.text}
                      </div>
                      
                      {/* Timestamp & Status */}
                      <div className={`flex items-center gap-1 mt-1.5 px-1 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? 'flex-row-reverse' : ''}`}>
                          <span className="text-[10px] text-gray-400 font-medium">
                              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                      </div>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isLoading && (
                <div className="flex gap-3 mr-auto max-w-[80%] animate-fade-in">
                     <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm text-gold-500">
                        <Bot className="w-5 h-5" />
                     </div>
                     <div className="bg-white border border-gray-100 px-4 py-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                        <div className="w-2 h-2 bg-psx-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-psx-400 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-psx-400 rounded-full animate-bounce delay-200"></div>
                     </div>
                </div>
            )}
            
            {/* Quick Suggestions (Only show if few messages) */}
            {messages.length < 3 && !isLoading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-8 px-2 animate-fade-in">
                    {suggestions.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => handleSend(language === 'ur' ? s.ur : s.en)}
                            className="text-left p-3 rounded-xl border border-psx-100 bg-white/60 hover:bg-white hover:border-psx-300 hover:shadow-sm transition-all flex items-center justify-between group"
                        >
                            <span className={`text-sm text-psx-800 font-medium ${fontClass}`}>{language === 'ur' ? s.ur : s.en}</span>
                            <ChevronRight className={`w-4 h-4 text-psx-300 group-hover:text-psx-600 transition-colors ${language === 'ur' ? 'rotate-180' : ''}`} />
                        </button>
                    ))}
                </div>
            )}

            <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-20 left-0 right-0 p-4 max-w-md mx-auto w-full z-40">
        <div className="bg-white/90 backdrop-blur-md p-2 rounded-[20px] border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-end gap-2">
            <button 
                type="button" 
                onClick={initChat}
                className="p-3 text-gray-400 hover:text-psx-600 hover:bg-psx-50 rounded-full transition-colors mb-0.5"
                title="Reset Chat"
            >
                <RefreshCw className="w-5 h-5" />
            </button>
            
            <textarea 
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                    if(e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend(inputValue);
                    }
                }}
                placeholder={t('Type your question here...', 'اپنا سوال یہاں لکھیں...')}
                className={`flex-1 bg-transparent border-none focus:ring-0 text-sm text-gray-800 placeholder-gray-400 resize-none py-3.5 max-h-32 ${language === 'ur' ? 'text-right' : 'text-left'}`}
                disabled={isLoading}
                style={{ minHeight: '44px' }}
            />
            
            <button 
                onClick={(e) => onFormSubmit(e)}
                disabled={!inputValue.trim() || isLoading}
                className={`p-3 rounded-full shadow-lg transition-all active:scale-95 mb-0.5
                    ${!inputValue.trim() || isLoading 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-psx-600 text-white hover:bg-psx-700 shadow-psx-600/20'}`}
            >
                <Send className={`w-5 h-5 ${language === 'ur' ? 'rotate-180' : 'ml-0.5'}`} />
            </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default ChatAssistant;