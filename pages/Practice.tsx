import React, { useState, useEffect } from 'react';
import { Dumbbell, Brain, Zap, RefreshCw, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';
import { useGame } from '../contexts/GameContext';
import { CURRICULUM } from '../constants';
import { Challenge, QuestionType } from '../types';

const Practice: React.FC = () => {
  const { t, language, progress, completeLesson } = useGame();
  const [dailyChallenges, setDailyChallenges] = useState<Challenge[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);

  // Styling helpers
  const textAlign = language === 'ur' ? 'text-right' : 'text-left';
  const flexDir = language === 'ur' ? 'flex-row-reverse' : 'flex-row';
  const fontClass = language === 'ur' ? 'font-serif' : 'font-sans';

  useEffect(() => {
    generateDailyDrill();
  }, []);

  const generateDailyDrill = () => {
    // Flatten all challenges from all lessons
    const allChallenges = CURRICULUM.flatMap(unit => 
        unit.lessons.flatMap(lesson => 
            lesson.challenges.filter(c => c.type === QuestionType.MULTIPLE_CHOICE || c.type === QuestionType.TRUE_FALSE)
        )
    );

    // Shuffle and pick 5
    const shuffled = [...allChallenges].sort(() => 0.5 - Math.random());
    setDailyChallenges(shuffled.slice(0, 5));
    setSessionComplete(false);
    setCurrentIndex(0);
    setScore(0);
  };

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  // Helper to get effective options including defaults for True/False
  const getEffectiveOptions = (challenge: Challenge) => {
      let optionsEn = challenge.options;
      let optionsUr = challenge.optionsUr;

      if (challenge.type === QuestionType.TRUE_FALSE) {
          if (!optionsEn || optionsEn.length === 0) optionsEn = ['True', 'False'];
          if (!optionsUr || optionsUr.length === 0) optionsUr = ['درست', 'غلط'];
      }

      return { optionsEn, optionsUr };
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    const current = dailyChallenges[currentIndex];
    
    const { optionsEn, optionsUr } = getEffectiveOptions(current);
    const displayedOptions = language === 'ur' && optionsUr ? optionsUr : optionsEn;
    
    // Find index of selected option
    const selectedIdx = displayedOptions?.indexOf(selectedOption);
    
    // Find index of correct answer in English options (source of truth)
    const correctAns = String(current.correctAnswer);
    const correctIdx = optionsEn?.indexOf(correctAns);
    
    // Verification logic
    const correct = selectedIdx !== undefined && correctIdx !== undefined && selectedIdx === correctIdx;
    
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < dailyChallenges.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setIsCorrect(false);
    } else {
      setSessionComplete(true);
      // Award XP for practice based on score
      const xp = score * 10 + 20; // Base 20 + 10 per correct
      completeLesson(`practice-${Date.now()}`, xp); 
    }
  };

  if (dailyChallenges.length === 0) {
      return (
          <div className="min-h-screen pt-20 pb-24 flex items-center justify-center text-gray-500">
              <div className="animate-pulse flex flex-col items-center gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-psx-500" />
                <span>Loading drill...</span>
              </div>
          </div>
      )
  }

  const currentChallenge = dailyChallenges[currentIndex];
  const { optionsEn, optionsUr } = getEffectiveOptions(currentChallenge);
  const displayedOptions = language === 'ur' && optionsUr ? optionsUr : optionsEn;
  
  const questionText = t(currentChallenge.question || '', currentChallenge.questionUr || '');
  const explanationText = t(currentChallenge.explanation || '', currentChallenge.explanationUr || '');

  return (
    <div className={`min-h-screen pb-24 pt-20`}>
      <TopBar />
      
      <div className="p-6 max-w-md mx-auto relative min-h-[80vh] flex flex-col">
        {/* Header */}
        <div className={`mb-6 ${textAlign}`}>
          <div className={`flex items-center gap-2 mb-1 ${flexDir} ${language === 'ur' ? 'justify-end' : ''}`}>
             <Dumbbell className="w-6 h-6 text-psx-600" />
             <h1 className="text-2xl font-bold text-psx-950">{t('Daily Drill', 'روزانہ کی مشق')}</h1>
          </div>
          <p className="text-gray-500 text-sm">{t('Keep your knowledge sharp.', 'اپنے علم کو تیز رکھیں۔')}</p>
        </div>

        {!sessionComplete ? (
          <div className="flex-1 flex flex-col">
            {/* Progress Bar */}
            <div className="w-full bg-gray-100 h-2 rounded-full mb-6">
                <div 
                    className="bg-psx-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentIndex) / dailyChallenges.length) * 100}%` }}
                ></div>
            </div>

            {/* Question Card */}
            <div className="glass-card p-6 rounded-2xl mb-4 flex-1 flex flex-col justify-center animate-fade-in">
                <span className={`text-xs text-psx-500 font-bold uppercase tracking-widest mb-4 ${textAlign} block`}>
                    {t('Question', 'سوال')} {currentIndex + 1} / {dailyChallenges.length}
                </span>
                <h2 className={`text-xl font-bold text-gray-900 mb-8 leading-relaxed ${textAlign} ${fontClass}`}>
                    {questionText}
                </h2>

                <div className="space-y-3">
                    {displayedOptions?.map((opt, idx) => {
                         let style = "border-gray-200 hover:border-psx-300 hover:bg-gray-50 text-gray-700";
                         
                         if (isSubmitted) {
                             const correctAns = String(currentChallenge.correctAnswer);
                             const correctIdx = optionsEn?.indexOf(correctAns);
                             const isThisCorrect = idx === correctIdx;
                             const isThisSelected = selectedOption === opt;
                             
                             if (isThisCorrect) style = "border-green-500 bg-green-50 text-green-900 font-bold";
                             else if (isThisSelected && !isCorrect) style = "border-red-500 bg-red-50 text-red-900";
                             else style = "border-gray-100 text-gray-400 opacity-50";
                         } else {
                             if (selectedOption === opt) style = "border-psx-500 bg-psx-50 ring-1 ring-psx-500 text-psx-900 font-medium";
                         }

                         return (
                            <button
                                key={idx}
                                onClick={() => handleOptionSelect(opt)}
                                disabled={isSubmitted}
                                className={`w-full p-4 border rounded-xl text-left transition-all ${style} ${textAlign} ${fontClass} flex items-center justify-between group`}
                            >
                                <span>{opt}</span>
                                {isSubmitted && (
                                    <>
                                     {/* Icons for feedback */}
                                     {((optionsEn?.indexOf(String(currentChallenge.correctAnswer)) === idx)) && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                                     {(selectedOption === opt && !isCorrect) && <XCircle className="w-5 h-5 text-red-500" />}
                                    </>
                                )}
                            </button>
                         )
                    })}
                </div>

                {isSubmitted && (
                    <div className="mt-6 pt-4 border-t border-gray-100 animate-fade-in">
                        <div className={`flex items-center gap-2 font-bold mb-2 ${isCorrect ? 'text-green-600' : 'text-red-500'} ${flexDir}`}>
                            {isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                            <span>{isCorrect ? t('Correct!', 'درست!') : t('Incorrect', 'غلط')}</span>
                        </div>
                        <p className={`text-sm text-gray-600 leading-relaxed ${textAlign} ${fontClass}`}>
                            {explanationText}
                        </p>
                    </div>
                )}
            </div>

            {/* Action Button */}
            <button
                onClick={isSubmitted ? handleNext : handleSubmit}
                disabled={!selectedOption}
                className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all active:scale-[0.98]
                    ${!selectedOption 
                        ? 'bg-gray-300 cursor-not-allowed' 
                        : isSubmitted 
                            ? 'bg-psx-600 hover:bg-psx-500' 
                            : 'bg-psx-800 hover:bg-psx-700'
                    }
                `}
            >
                {isSubmitted ? t('Next', 'اگلا') : t('Check Answer', 'جواب چیک کریں')}
            </button>
          </div>
        ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-24 h-24 bg-gradient-to-br from-gold-300 to-gold-500 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-gold-500/30">
                    <Zap className="w-10 h-10 text-white fill-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('Drill Complete!', 'مشق مکمل!')}</h2>
                <p className="text-gray-500 mb-8">{t(`You scored ${score} out of 5`, `آپ نے 5 میں سے ${score} نمبر حاصل کیے`)}</p>
                
                <div className="w-full space-y-4">
                    <button
                        onClick={generateDailyDrill}
                        className="w-full py-4 bg-psx-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-psx-500 transition-colors shadow-lg shadow-psx-600/20"
                    >
                        <RefreshCw className="w-5 h-5" />
                        <span>{t('Practice Again', 'دوبارہ مشق کریں')}</span>
                    </button>
                </div>
            </div>
        )}

      </div>
      <BottomNav />
    </div>
  );
};

export default Practice;