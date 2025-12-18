import React from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';
import { Globe, Moon, Sun, RotateCcw, Edit2, Smartphone } from 'lucide-react';

const Profile: React.FC = () => {
  const { 
    name, 
    language, 
    setLanguage, 
    toggleTheme, 
    theme, 
    resetJourney, 
    currentDay,
    logs,
    selectedHabitIds,
    allHabits,
    setView,
    installPrompt,
    installApp
  } = useStore();
  
  const t = UI_TEXT;
  const lang = language || 'en';

  // --- Logic duplication from Journey.tsx for consistent stats ---
  const analyzeDay = (day: number) => {
    const log = logs[day];
    if (!log || selectedHabitIds.length === 0) return 'empty';
    const statuses = selectedHabitIds.map(id => log.habits?.[id]);
    const allInteraction = statuses.every(s => s === 'completed' || s === 'skipped');
    if (!allInteraction) return 'empty'; 
    const allCompleted = statuses.every(s => s === 'completed');
    if (allCompleted) return 'perfect';
    return 'handled'; 
  };

  const getDayState = (day: number) => {
    if (day > currentDay) return 'future';
    const status = analyzeDay(day);
    if (status === 'empty') return 'missed';
    if (status === 'handled') return 'resistance';
    if (status === 'perfect') {
      if (day === 1) return 'flow';
      const prevStatus = analyzeDay(day - 1);
      return (prevStatus === 'perfect') ? 'flow' : 'return';
    }
    return 'missed';
  };

  let flowCount = 0;
  let resistanceCount = 0;
  let returnCount = 0;

  for (let d = 1; d <= currentDay; d++) {
    const s = getDayState(d);
    if (s === 'flow') flowCount++;
    if (s === 'resistance') resistanceCount++;
    if (s === 'return') returnCount++;
  }

  const completedTotal = flowCount + returnCount;
  const progressPercent = Math.round((completedTotal / 40) * 100);

  return (
    <div className="flex flex-col h-full bg-warm-50 dark:bg-navy-900 overflow-y-auto pb-24 animate-page-enter">
      <div className="p-6 pt-10">
        <h1 className="text-2xl font-bold text-warm-900 dark:text-warm-50">{t.profile[lang]}</h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Name Card */}
        <div className="bg-white dark:bg-navy-800 p-6 rounded-2xl shadow-sm border border-warm-100 dark:border-navy-900 transition-colors duration-300">
            <h2 className="text-xl font-semibold text-warm-900 dark:text-warm-100">{name}</h2>
            <div className="mt-4">
                <div className="flex justify-between text-sm text-warm-500 mb-2">
                    <span>{t.journey[lang]}</span>
                    <span>{progressPercent}% ({completedTotal}/40)</span>
                </div>
                <div className="h-2 bg-warm-100 dark:bg-navy-900 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-accent transition-all duration-500" 
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-navy-800 p-4 rounded-xl border border-warm-100 dark:border-navy-900 text-center transition-colors duration-300">
                <span className="block text-3xl font-bold text-flow mb-1">{completedTotal}</span>
                <span className="text-xs text-warm-500 uppercase tracking-wide">{t.completedDays[lang]}</span>
            </div>
            <div className="bg-white dark:bg-navy-800 p-4 rounded-xl border border-warm-100 dark:border-navy-900 text-center transition-colors duration-300">
                <span className="block text-3xl font-bold text-resistance mb-1">{resistanceCount}</span>
                <span className="text-xs text-warm-500 uppercase tracking-wide">{t.resistance[lang]}</span>
            </div>
             <div className="col-span-2 bg-white dark:bg-navy-800 p-4 rounded-xl border border-warm-100 dark:border-navy-900 text-center transition-colors duration-300">
                <span className="block text-3xl font-bold text-return mb-1">{returnCount}</span>
                <span className="text-xs text-warm-500 uppercase tracking-wide">{t.returnDays[lang]}</span>
            </div>
        </div>

        {/* Selected Habits List (Read Only + Edit Trigger) */}
        <div>
            <div className="flex items-center justify-between mb-3 ml-1">
               <h3 className="text-sm uppercase tracking-wider text-warm-400">{t.habitsList[lang]}</h3>
               <button 
                 onClick={() => setView('habits')}
                 className="p-1.5 bg-warm-100 dark:bg-navy-800 rounded-full text-warm-500 hover:text-warm-900 dark:text-warm-400 dark:hover:text-warm-200 transition-colors"
               >
                 <Edit2 size={14} />
               </button>
            </div>
            <div className="flex flex-wrap gap-2">
                {selectedHabitIds.map(id => {
                    const h = allHabits.find(hab => hab.id === id);
                    return (
                        <span key={id} className="px-3 py-1 bg-warm-200 dark:bg-navy-800 text-warm-800 dark:text-warm-200 rounded-full text-sm transition-colors duration-300">
                            {h?.name[lang]}
                        </span>
                    );
                })}
            </div>
        </div>

        {/* Settings */}
        <div className="space-y-3 pt-4">
            {installPrompt && (
              <button 
                type="button"
                onClick={installApp}
                className="w-full flex items-center justify-between p-4 bg-accent/10 dark:bg-accent/10 rounded-xl border border-accent/20 transition-colors duration-300 active:scale-95"
              >
                  <div className="flex items-center gap-3 text-accent dark:text-accent">
                      <Smartphone size={20} />
                      <span className="font-semibold">{lang === 'ar' ? 'تحميل التطبيق' : 'Install App'}</span>
                  </div>
              </button>
            )}

            <button 
                type="button"
                onClick={toggleTheme}
                className="w-full flex items-center justify-between p-4 bg-white dark:bg-navy-800 rounded-xl border border-warm-100 dark:border-navy-900 transition-colors duration-300 active:scale-95"
              >
                <div className="flex items-center gap-3">
                    {theme === 'light' ? <Moon size={20} className="text-warm-400"/> : <Sun size={20} className="text-warm-400"/>}
                    <span className="text-warm-900 dark:text-warm-100">{t.theme[lang]}</span>
                </div>
            </button>

            <button 
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="w-full flex items-center justify-between p-4 bg-white dark:bg-navy-800 rounded-xl border border-warm-100 dark:border-navy-900 transition-colors duration-300 active:scale-95"
            >
                <div className="flex items-center gap-3">
                    <Globe size={20} className="text-warm-400"/>
                    <span className="text-warm-900 dark:text-warm-100">{t.language[lang]}</span>
                </div>
                <span className="text-sm text-warm-500">{language === 'en' ? 'English' : 'العربية'}</span>
            </button>
            
            <button 
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    resetJourney();
                }}
                className="w-full flex items-center justify-between p-4 bg-missed/10 dark:bg-missed/10 rounded-xl border border-missed/20 transition-colors duration-300 active:scale-95"
            >
                <div className="flex items-center gap-3 text-missed dark:text-missed-red">
                    <RotateCcw size={20} />
                    <span>{t.reset[lang]}</span>
                </div>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;