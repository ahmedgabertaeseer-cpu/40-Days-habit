import React from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';
import { ChevronLeft } from 'lucide-react';

const ReflectionsHistory: React.FC = () => {
  const { language, logs, setView, setTab } = useStore();
  const t = UI_TEXT;
  const lang = language || 'en';

  // Extract days with reflections
  const daysWithReflections = Object.keys(logs)
    .map(Number)
    .filter(day => logs[day]?.reflection)
    .sort((a, b) => b - a); // Newest first

  const handleBack = () => {
    setView('main');
    setTab('home');
  };

  return (
    <div className="flex flex-col h-screen bg-warm-50 dark:bg-navy-900 animate-page-enter">
      {/* Header */}
      <div className="flex items-center p-6 pt-10 mb-2">
        <button 
           onClick={handleBack}
           className="p-2 -ml-2 text-warm-500 dark:text-warm-400 hover:text-warm-900 dark:hover:text-warm-100"
        >
          <ChevronLeft className={lang === 'ar' ? 'rotate-180' : ''} size={28} />
        </button>
        <span className="text-2xl font-bold ml-2 text-warm-900 dark:text-warm-50">
            {t.history[lang]}
        </span>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-4">
        {daysWithReflections.length === 0 ? (
          <div className="text-center py-20 text-warm-400 dark:text-warm-600">
            <p>{t.noReflections[lang]}</p>
          </div>
        ) : (
          daysWithReflections.map((day, index) => {
             const delayClass = `delay-${Math.min((index + 1) * 100, 500)}`;
             return (
               <div 
                 key={day}
                 className={`bg-white dark:bg-navy-800 p-6 rounded-2xl shadow-sm border border-warm-100 dark:border-navy-900 animate-fade-slide ${delayClass}`}
               >
                 <div className="flex justify-between items-center mb-3">
                   <span className="text-sm font-bold uppercase tracking-wide text-accent dark:text-accent">
                     {t.day[lang]} {day}
                   </span>
                 </div>
                 <p className="text-warm-800 dark:text-warm-200 text-sm leading-relaxed whitespace-pre-wrap">
                   {logs[day].reflection}
                 </p>
               </div>
             );
          })
        )}
      </div>
    </div>
  );
};

export default ReflectionsHistory;