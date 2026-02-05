import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { X, ArrowRight, AlertCircle, CheckCircle2, HelpCircle, BookOpen, Shuffle } from 'lucide-react';
import { CURRICULUM } from '../constants';
import { useGame } from '../contexts/GameContext';
import { getAIExplanation } from '../services/geminiService';
import { QuestionType, Challenge } from '../types';

const LessonPlayer: React.FC = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { completeLesson, language, t } = useGame();

  const currentUnit = CURRICULUM.find(u => u.lessons.some(l => l.id === lessonId));
  const lessonData = currentUnit?.lessons.find(l => l.id === lessonId);

  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  
  // -- Shared State --
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  
  // -- Matching Game State --
  const [matches, setMatches] = useState<Record<string, string>>({}); // { leftId: rightId }
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [shuffledRightItems, setShuffledRightItems] = useState<{id: string, text: string}[]>([]);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (!lessonData) navigate('/');
  }, [lessonData, navigate]);

  // Init logic for current challenge
  useEffect(() => {
    if (!lessonData || !lessonData.challenges[currentChallengeIndex]) return;
    
    const challenge = lessonData.challenges[currentChallengeIndex];
    
    // Reset Matching State
    if (challenge.type === QuestionType.MATCHING && challenge.pairs) {
        const rights = challenge.pairs.map(p => ({
            id: p.id,
            text: language === 'ur' && p.rightUr ? p.rightUr : p.right
        }));
        // Shuffle right side
        setShuffledRightItems([...rights].sort(() => Math.random() - 0.5));
        setMatches({});
        setSelectedLeft(null);
    }
  }, [currentChallengeIndex, lessonData, language]);

  if (!lessonData) return null;

  if (!lessonData.challenges || lessonData.challenges.length === 0) {
      return <div className="p-8 text-center">No content available for this lesson. <button onClick={() => navigate('/')} className="text-blue-500 underline">Go Back</button></div>;
  }

  const currentChallenge: Challenge = lessonData.challenges[currentChallengeIndex];
  const progressPercent = ((currentChallengeIndex + 1) / lessonData.challenges.length) * 100;
  const isReading = currentChallenge.type === QuestionType.READING;
  const isMatching = currentChallenge.type === QuestionType.MATCHING;
  const isFillBlank = currentChallenge.type === QuestionType.FILL_BLANK;
  const isLastChallenge = currentChallengeIndex + 1 === lessonData.challenges.length;

  const dir = language === 'ur' ? 'rtl' : 'ltr';
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const fontClass = language === 'ur' ? 'font-serif leading-loose' : 'font-sans';
  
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

  // --- Handlers ---

  const handleMatchingClick = (side: 'left' | 'right', id: string) => {
      if (isSubmitted) return;
      
      if (side === 'left') {
          // If already matched, remove match
          if (matches[id]) {
             const newMatches = {...matches};
             delete newMatches[id];
             setMatches(newMatches);
          }
          setSelectedLeft(id);
      } else {
          // Right side click
          if (selectedLeft) {
              setMatches(prev => ({...prev, [selectedLeft]: id}));
              setSelectedLeft(null);
          }
      }
  };

  const handleSubmit = () => {
    if (isReading) {
        handleNext();
        return;
    }

    let correct = false;

    if (isMatching && currentChallenge.pairs) {
        // Check if all pairs are matched correctly
        // We assume pair.id is the key for both left and right logically in this simple implementation
        // or rather, we mapped right items with same ID.
        // Let's verify: shuffledRightItems has {id: p.id}. matches stores {leftId: rightId}.
        // Left items also have ID p.id. So correct match is leftId === rightId.
        const allCorrect = currentChallenge.pairs.every(p => matches[p.id] === p.id);
        const allMatched = Object.keys(matches).length === currentChallenge.pairs.length;
        correct = allMatched && allCorrect;
    } else {
        // Standard (MC, TrueFalse, FillBlank)
        if (!selectedOption) return;
        
        const displayedOptions = language === 'ur' && currentChallenge.optionsUr 
            ? currentChallenge.optionsUr 
            : currentChallenge.options || [];
            
        const selectedIndex = displayedOptions.indexOf(selectedOption);
        const correctOptionEnglish = currentChallenge.correctAnswer;
        const correctIndex = (currentChallenge.options || []).indexOf(correctOptionEnglish as string);

        correct = selectedIndex === correctIndex;
    }
    
    setIsCorrect(correct);
    setIsSubmitted(true);

    if (!correct) {
        fetchAiExplanation();
    }
  };

  const handleNext = () => {
    if (currentChallengeIndex + 1 < lessonData.challenges.length) {
      setCurrentChallengeIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setIsCorrect(false);
      setAiTip(null);
    } else {
        handleFinish();
    }
  };

  const handleFinish = () => {
      completeLesson(lessonData.id, lessonData.xpReward);
      navigate('/');
  };

  const fetchAiExplanation = async () => {
    setLoadingAi(true);
    const questionText = t(currentChallenge.question || '', currentChallenge.questionUr || '');
    
    // Determine user input string for AI context
    let userInput = selectedOption || "Unknown";
    if (isMatching) {
        userInput = "Incorrect matching pairs";
    }

    const text = await getAIExplanation(
      currentChallenge.conceptTag,
      questionText,
      userInput
    );
    setAiTip(text);
    setLoadingAi(false);
  };

  // Content Selection
  const titleText = t(currentChallenge.title || '', currentChallenge.titleUr || '');
  const bodyText = t(currentChallenge.text || '', currentChallenge.textUr || '');
  const questionText = t(currentChallenge.question || '', currentChallenge.questionUr || '');
  const optionsList = language === 'ur' && currentChallenge.optionsUr ? currentChallenge.optionsUr : currentChallenge.options;
  const explanationText = t(currentChallenge.explanation || '', currentChallenge.explanationUr || '');

  // Renderers
  const renderFillBlank = () => {
      // Split question text by [BLANK] or regex. 
      // Assumption: currentChallenge.question has "_______" or we replace a placeholder.
      // Actually, looking at constants, I used "_______" in the text.
      const parts = questionText.split('_______');
      
      return (
          <div className="animate-fade-in">
              <h1 className={`text-xl font-medium text-gray-900 leading-relaxed mb-8 ${textAlign} ${fontClass} flex flex-wrap items-baseline gap-2`}>
                  <span>{parts[0]}</span>
                  <span className={`inline-block min-w-[100px] border-b-2 border-psx-600 text-center px-2 font-bold text-psx-700
                      ${selectedOption ? 'bg-psx-50' : 'bg-gray-100 text-transparent'}
                  `}>
                      {selectedOption || "answer"}
                  </span>
                  <span>{parts[1]}</span>
              </h1>

              <div className="grid grid-cols-2 gap-3">
                  {optionsList?.map((option, idx) => {
                        const isSelected = selectedOption === option;
                        let btnClass = "border-gray-200 hover:border-psx-400 bg-white";
                        
                        if (isSubmitted) {
                             const correctOptionEnglish = currentChallenge.correctAnswer;
                             const correctIndex = (currentChallenge.options || []).indexOf(correctOptionEnglish as string);
                             const isThisCorrect = idx === correctIndex;
                             
                             if (isThisCorrect) btnClass = "bg-green-100 border-green-500 text-green-800";
                             else if (isSelected) btnClass = "bg-red-100 border-red-500 text-red-800";
                             else btnClass = "opacity-50 border-gray-100";
                        } else if (isSelected) {
                             btnClass = "bg-psx-600 border-psx-600 text-white shadow-lg transform scale-105";
                        }

                        return (
                            <button
                                key={idx}
                                onClick={() => !isSubmitted && setSelectedOption(option)}
                                disabled={isSubmitted}
                                className={`p-4 rounded-xl border font-bold transition-all duration-200 ${btnClass} ${fontClass}`}
                            >
                                {option}
                            </button>
                        );
                  })}
              </div>
          </div>
      );
  };

  const renderMatching = () => {
      if (!currentChallenge.pairs) return null;
      
      return (
          <div className="animate-fade-in">
              <h1 className={`text-lg font-bold text-gray-900 mb-6 ${textAlign} ${fontClass}`}>
                  {questionText}
              </h1>
              
              <div className="flex gap-4 sm:gap-8 justify-between">
                  {/* Left Column */}
                  <div className="flex-1 space-y-3">
                      {currentChallenge.pairs.map((pair) => {
                          const isSelected = selectedLeft === pair.id;
                          const isMatched = !!matches[pair.id];
                          const matchedRightId = matches[pair.id];
                          
                          // Check correctness if submitted
                          let statusClass = "border-gray-200 bg-white";
                          if (isSubmitted) {
                              if (matchedRightId === pair.id) statusClass = "border-green-500 bg-green-50 text-green-900";
                              else statusClass = "border-red-500 bg-red-50 text-red-900";
                          } else if (isMatched) {
                              statusClass = "border-psx-500 bg-psx-50 text-psx-900";
                          } else if (isSelected) {
                              statusClass = "border-psx-600 bg-psx-600 text-white ring-2 ring-offset-2 ring-psx-300";
                          }

                          return (
                              <button
                                key={pair.id}
                                onClick={() => handleMatchingClick('left', pair.id)}
                                disabled={isSubmitted}
                                className={`w-full p-4 rounded-xl border text-sm font-medium transition-all shadow-sm h-20 flex items-center justify-center text-center ${statusClass} ${fontClass}`}
                              >
                                {language === 'ur' && pair.leftUr ? pair.leftUr : pair.left}
                              </button>
                          )
                      })}
                  </div>

                  {/* Connectors (Visual only, simple dots) */}
                  <div className="flex flex-col justify-around py-4">
                      {currentChallenge.pairs.map((_, i) => (
                           <div key={i} className="w-2 h-2 rounded-full bg-gray-200"></div>
                      ))}
                  </div>

                  {/* Right Column (Shuffled) */}
                  <div className="flex-1 space-y-3">
                      {shuffledRightItems.map((item) => {
                          // Find if this item is part of any match
                          const matchedLeftId = Object.keys(matches).find(key => matches[key] === item.id);
                          
                          let statusClass = "border-gray-200 bg-white";
                          if (isSubmitted) {
                               const correctLeftId = item.id; // Since ID is same
                               if (matchedLeftId === correctLeftId) statusClass = "border-green-500 bg-green-50 text-green-900";
                               else if (matchedLeftId) statusClass = "border-red-500 bg-red-50 text-red-900";
                          } else if (matchedLeftId) {
                               statusClass = "border-psx-500 bg-psx-50 text-psx-900";
                          }

                          return (
                              <button
                                key={item.id}
                                onClick={() => handleMatchingClick('right', item.id)}
                                disabled={isSubmitted}
                                className={`w-full p-4 rounded-xl border text-sm font-medium transition-all shadow-sm h-20 flex items-center justify-center text-center ${statusClass} ${fontClass}`}
                              >
                                {item.text}
                              </button>
                          )
                      })}
                  </div>
              </div>
          </div>
      );
  };

  return (
    <div className={`min-h-screen bg-white md:bg-transparent flex flex-col max-w-md mx-auto ${dir === 'rtl' ? 'font-serif' : ''}`}>
      
      {/* Container wrapper */}
      <div className="flex-1 flex flex-col bg-white md:rounded-2xl md:shadow-xl md:my-8 md:overflow-hidden min-h-screen md:min-h-[800px]">
          {/* Header */}
          <div className={`h-16 px-6 flex items-center justify-between border-b border-gray-100 bg-white z-10 ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
             <div className={`flex flex-col ${textAlign}`}>
                <span className="text-xs font-bold text-gray-400 tracking-widest uppercase truncate max-w-[150px]">
                    {t(lessonData.title, lessonData.titleUr || lessonData.title)}
                </span>
                <span className={`text-[10px] font-medium text-psx-600`}>
                    {getDifficultyLabel(lessonData.difficulty)}
                </span>
             </div>
             <button onClick={() => navigate('/')} className="text-gray-400 hover:text-gray-800 transition-colors p-2 hover:bg-gray-50 rounded-full">
                <X className="w-5 h-5" />
             </button>
          </div>

          {/* Progress Line */}
          <div className="w-full bg-gray-50 h-1.5">
             <div 
                className="bg-psx-600 h-full transition-all duration-300 rounded-r-full"
                style={{ width: `${progressPercent}%`, float: language === 'ur' ? 'right' : 'left' }}
             ></div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
             
             {/* Render Reading Card */}
             {isReading && (
                 <div className="animate-fade-in mt-2">
                     <div className="flex items-center gap-2 text-psx-700 mb-6 bg-psx-50 p-3 rounded-xl w-fit border border-psx-100">
                        <BookOpen className="w-5 h-5" />
                        <span className="text-xs font-bold uppercase tracking-wider">{t('Concept', 'تصور')}</span>
                     </div>
                     <h1 className={`text-3xl font-bold text-gray-900 mb-6 ${textAlign} ${fontClass}`}>
                         {titleText}
                     </h1>
                     <div className={`text-gray-700 text-lg leading-loose ${textAlign} ${fontClass}`}>
                         {bodyText}
                     </div>
                 </div>
             )}

             {/* Render Interactive Modules */}
             {!isReading && (
                <div className="mb-8 mt-2">
                    {/* Module Type Badge */}
                    <div className={`flex items-center gap-2 mb-6 ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                        {isMatching ? (
                             <div className="flex items-center gap-2 text-purple-600 bg-purple-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Shuffle className="w-3.5 h-3.5" />
                                <span>{t('Matching', 'جوڑ ملائیں')}</span>
                             </div>
                        ) : isFillBlank ? (
                             <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <div className="w-3.5 h-3.5 border-2 border-dashed border-blue-600 rounded-sm"></div>
                                <span>{t('Fill Blank', 'خالی جگہ پر کریں')}</span>
                             </div>
                        ) : null}
                    </div>

                    {/* Specific Renderers */}
                    {isFillBlank && renderFillBlank()}
                    {isMatching && renderMatching()}
                    
                    {/* Standard MC/TrueFalse Renderer */}
                    {!isFillBlank && !isMatching && (
                        <div className="animate-fade-in">
                            <h1 className={`text-xl font-medium text-gray-900 leading-relaxed mb-6 ${textAlign} ${fontClass}`}>
                                {questionText}
                            </h1>
                            <div className="space-y-3">
                                {optionsList?.map((option, idx) => {
                                    let borderClass = 'border-gray-200 hover:border-gray-300 hover:shadow-sm';
                                    let bgClass = 'bg-white';
                                    let textClass = 'text-gray-700';

                                    // Calculate visual state
                                    const correctIndex = (currentChallenge.options || []).indexOf(currentChallenge.correctAnswer as string);
                                    const isThisCorrect = idx === correctIndex;
                                    const isSelected = selectedOption === option;

                                    if (isSubmitted) {
                                        if (isThisCorrect) {
                                            borderClass = 'border-green-500 bg-green-50/50';
                                            textClass = 'text-green-900 font-medium';
                                        } else if (isSelected && !isCorrect) {
                                            borderClass = 'border-red-500 bg-red-50/50';
                                            textClass = 'text-red-900';
                                        } else {
                                            borderClass = 'border-gray-100 opacity-50';
                                        }
                                    } else if (isSelected) {
                                        borderClass = 'border-psx-600 bg-psx-50 ring-1 ring-psx-600 shadow-md';
                                        textClass = 'text-psx-900 font-medium';
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => !isSubmitted && setSelectedOption(option)}
                                            disabled={isSubmitted}
                                            className={`w-full p-5 text-left border rounded-xl transition-all duration-200 flex items-center justify-between group ${borderClass} ${bgClass} ${language === 'ur' ? 'flex-row-reverse' : ''}`}
                                        >
                                            <span className={`text-base ${textClass} ${fontClass} ${textAlign} flex-1`}>{option}</span>
                                            {isSubmitted && isThisCorrect && (
                                                <CheckCircle2 className="w-6 h-6 text-green-600" />
                                            )}
                                            {isSubmitted && isSelected && !isCorrect && (
                                                <AlertCircle className="w-6 h-6 text-red-500" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
             )}

             {/* Feedback Section */}
             {isSubmitted && !isReading && (
                 <div className="animate-fade-in space-y-4 mb-8">
                     <div className={`p-5 rounded-xl border text-sm shadow-sm ${isCorrect ? 'bg-green-50 border-green-200 text-green-900' : 'bg-gray-50 border-gray-200 text-gray-800'}`}>
                         <div className={`font-bold mb-2 flex items-center gap-2 text-base ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                             {isCorrect ? t('Correct Analysis', 'درست تجزیہ') : t('Market Insight', 'مارکیٹ کی بصیرت')}
                         </div>
                         <p className={`opacity-90 leading-relaxed text-base ${textAlign} ${fontClass}`}>{explanationText}</p>
                     </div>

                     {!isCorrect && aiTip && (
                         <div className="p-5 rounded-xl border border-gold-200 bg-gold-50/50 text-gold-900 text-sm shadow-sm">
                             <div className={`flex items-center gap-2 font-bold mb-2 text-gold-700 text-base ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                                 <HelpCircle className="w-5 h-5" />
                                 <span>{t('Tutor Note', 'ٹیوٹر کا نوٹ')}</span>
                             </div>
                             <p className={`${textAlign} ${fontClass} text-base`}>{aiTip}</p>
                         </div>
                     )}
                     
                     {!isCorrect && !aiTip && loadingAi && (
                         <div className={`text-xs text-gray-400 flex items-center gap-2 p-2 ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                             <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                             {t('Generating explanation...', 'وضاحت تیار کی جا رہی ہے...')}
                         </div>
                     )}
                 </div>
             )}
          </div>

          {/* Action Footer */}
          <div className="p-6 bg-white border-t border-gray-100">
             {!isSubmitted && !isReading ? (
                 <button
                    onClick={handleSubmit}
                    // Validate enable condition based on type
                    disabled={
                        (isMatching && Object.keys(matches).length !== (currentChallenge.pairs?.length || 0)) ||
                        (!isMatching && !selectedOption)
                    }
                    className={`w-full py-4 rounded-xl font-bold text-base transition-all transform active:scale-[0.98] ${fontClass}
                        ${(isMatching ? Object.keys(matches).length === (currentChallenge.pairs?.length || 0) : selectedOption)
                            ? 'bg-psx-900 text-white hover:bg-psx-800 shadow-xl shadow-psx-900/20' 
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
                    `}
                 >
                    {t('Confirm Selection', 'انتخاب کی تصدیق کریں')}
                 </button>
             ) : (
                 <button
                    onClick={isLastChallenge ? handleFinish : handleNext}
                    className={`w-full py-4 rounded-xl font-bold text-base bg-psx-600 text-white hover:bg-psx-500 shadow-xl shadow-psx-600/20 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] ${fontClass} ${language === 'ur' ? 'flex-row-reverse' : ''}`}
                 >
                    <span>
                        {isLastChallenge 
                            ? t('Complete Module', 'ماڈیول مکمل کریں') 
                            : isReading ? t('Continue', 'جاری رکھیں') : t('Next Question', 'اگلا سوال')}
                    </span>
                    <ArrowRight className={`w-5 h-5 ${language === 'ur' ? 'rotate-180' : ''}`} />
                 </button>
             )}
          </div>
      </div>
    </div>
  );
};

export default LessonPlayer;