import React, { useState } from 'react';
import { useStore } from '../store';
import { UI_TEXT, QUOTES } from '../constants';
import { X } from 'lucide-react';

type DayState = 'flow' | 'resistance' | 'return' | 'missed' | 'future' | 'current';

const Journey: React.FC = () => {
  const { language, logs, currentDay, selectedHabitIds, allHabits } = useStore();
  const t = UI_TEXT;
  const lang = language || 'en';
  const [selectedDayModal, setSelectedDayModal] = useState<number | null>(null);

  const days = Array.from({ length: 40 }, (_, i) => i + 1);

  // Helper to determine day status based on strict logic
  // Returns: 'perfect' (all done), 'handled' (some done/skipped), 'empty'
  const analyzeDay = (day: number) => {
    const log = logs[day];
    if (!log || selectedHabitIds.length === 0) return 'empty';
    
    // Check if there is interaction with ALL selected habits
    const statuses = selectedHabitIds.map(id => log.habits?.[id]);
    const allInteraction = statuses.every(s => s === 'completed' || s === 'skipped');
    
    if (!allInteraction) return 'empty'; // Or partial, but treating as incomplete for cycle

    const allCompleted = statuses.every(s => s === 'completed');
    if (allCompleted) return 'perfect';
    
    return 'handled'; // Meaning some were skipped (Resistance)
  };

  const getDayState = (day: number): DayState => {
    if (day > currentDay) return 'future';

    const status = analyzeDay(day);
    
    // Current Day Highlight (Logic override for visual border, but color depends on status)
    // We handle current day visual separately in render, here we calculate color logic.
    
    if (status === 'empty') {
      // If it's today and empty, it's just 'future-like' or 'current empty'
      if (day === currentDay) return 'current'; 
      return 'missed';
    }

    if (status === 'handled') {
      return 'resistance'; // User engaged but skipped some -> Resistance
    }

    if (status === 'perfect') {
      // Check previous day to distinguish Flow vs Return
      if (day === 1) return 'flow';
      
      const prevStatus = analyzeDay(day - 1);
      if (prevStatus === 'perfect') {
        return 'flow';
      } else {
        return 'return'; // Previous was empty/missed or resistance
      }
    }

    return 'missed';
  };

  // Calculate Stats
  let flowCount = 0;
  let resistanceCount = 0;
  let returnCount = 0;

  for (let d = 1; d <= currentDay; d++) {
    const s = getDayState(d);
    if (s === 'flow') flowCount++;
    if (s === 'resistance') resistanceCount++;
    if (s === 'return') returnCount++;
  }

  return (
    <div className="flex flex-col h-full bg-warm-50 dark:bg-navy-900 animate-page-enter">
      {/* Header */}
      <div className="p-6 pt-10">
        <h1 className="text-2xl font-bold text-warm-900 dark:text-warm-50">{t.journey[lang]}</h1>
        <p className="text-warm-500 dark:text-warm-400 mt-1">
           {t.day[lang]} {currentDay} {t.of[lang]} 40
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        
        {/* Stats Card */}
        <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 shadow-sm border border-warm-100 dark:border-navy-900 mb-6 flex justify-between animate-fade-slide delay-100">
           <div className="text-center flex-1 border-r border-warm-100 dark:border-navy-900 last:border-0">
              <span className="block text-2xl font-bold text-flow">{flowCount}</span>
              <span className="text-xs uppercase tracking-wide text-warm-400 dark:text-warm-500">{t.flow[lang]}</span>
           </div>
           <div className="text-center flex-1 border-r border-warm-100 dark:border-navy-900 last:border-0">
              <span className="block text-2xl font-bold text-resistance">{resistanceCount}</span>
              <span className="text-xs uppercase tracking-wide text-warm-400 dark:text-warm-500">{t.resistance[lang]}</span>
           </div>
           <div className="text-center flex-1">
              <span className="block text-2xl font-bold text-return">{returnCount}</span>
              <span className="text-xs uppercase tracking-wide text-warm-400 dark:text-warm-500">{t.return[lang]}</span>
           </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-5 gap-3 mb-6">
          {days.map((day, index) => {
            const state = getDayState(day);
            const isCurrent = day === currentDay;
            
            let bgClass = '';
            let textClass = '';
            const delayClass = `delay-${Math.min((Math.floor(index/5) + 1) * 100, 500)}`;

            switch(state) {
              case 'flow':
                bgClass = 'bg-flow text-white shadow-sm';
                textClass = 'text-white';
                break;
              case 'resistance':
                bgClass = 'bg-resistance text-white shadow-sm';
                textClass = 'text-white';
                break;
              case 'return':
                bgClass = 'bg-return text-white shadow-sm';
                textClass = 'text-white';
                break;
              case 'missed':
                bgClass = 'bg-warm-200 dark:bg-navy-800 text-warm-400';
                textClass = 'text-warm-400 dark:text-warm-600';
                break;
              case 'future':
                bgClass = 'bg-warm-100 dark:bg-navy-800/30 text-warm-300';
                textClass = 'text-warm-300 dark:text-navy-700';
                break;
              case 'current':
                 bgClass = 'bg-transparent border-2 border-warm-900 dark:border-warm-100';
                 textClass = 'text-warm-900 dark:text-warm-100 font-bold';
                 break;
            }

            if (isCurrent && state !== 'current') {
                // If current day has a state (e.g. flow), keep the state color but add a border
                bgClass += ' ring-2 ring-warm-900 dark:ring-warm-100 ring-offset-2 dark:ring-offset-navy-900';
            }

            return (
              <button
                key={day}
                onClick={() => day <= currentDay && setSelectedDayModal(day)}
                disabled={day > currentDay}
                className={`aspect-square rounded-xl flex items-center justify-center text-sm transition-all duration-300 animate-fade-slide ${delayClass} ${bgClass} ${textClass}`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="bg-white dark:bg-navy-800 rounded-2xl p-5 shadow-sm border border-warm-100 dark:border-navy-900 animate-fade-slide delay-500">
           <h3 className="text-xs font-bold uppercase tracking-wide text-warm-400 dark:text-warm-500 mb-3">
             {t.journeyLegend[lang]}
           </h3>
           <div className="space-y-2">
              <div className="flex items-center gap-3">
                 <div className="w-3 h-3 rounded-full bg-flow"></div>
                 <span className="text-sm text-warm-600 dark:text-warm-300">{t.flow[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-3 h-3 rounded-full bg-resistance"></div>
                 <span className="text-sm text-warm-600 dark:text-warm-300">{t.resistance[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-3 h-3 rounded-full bg-return"></div>
                 <span className="text-sm text-warm-600 dark:text-warm-300">{t.return[lang]}</span>
              </div>
           </div>
        </div>

      </div>

      {/* Modal */}
      {selectedDayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div 
            className="bg-white dark:bg-navy-900 w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden transition-colors duration-300 animate-fade-slide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-warm-100 dark:border-navy-800 flex justify-between items-center bg-warm-50/50 dark:bg-navy-900/50">
              <h3 className="text-xl font-bold text-warm-900 dark:text-warm-50">
                {t.day[lang]} {selectedDayModal}
              </h3>
              <button 
                onClick={() => setSelectedDayModal(null)} 
                className="p-2 bg-warm-100 dark:bg-navy-800 rounded-full text-warm-500 hover:text-warm-900 dark:text-warm-400 dark:hover:text-warm-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-warm-400 dark:text-warm-500 mb-3 font-semibold">{t.habitsList[lang]}</h4>
                <div className="space-y-2">
                  {selectedHabitIds.map(hid => {
                    const habit = allHabits.find(h => h.id === hid);
                    const status = logs[selectedDayModal]?.habits?.[hid];
                    
                    return (
                      <div key={hid} className="flex items-center justify-between p-3 rounded-xl bg-warm-50 dark:bg-navy-800/50 border border-warm-100 dark:border-navy-800">
                         <span className="text-warm-700 dark:text-warm-200 font-medium text-sm">{habit?.name[lang]}</span>
                         <span className={`px-2 py-1 rounded-md text-[10px] uppercase tracking-wide font-bold ${
                           status === 'completed' ? 'bg-flow/20 text-flow' :
                           status === 'skipped' ? 'bg-resistance/20 text-resistance' :
                           'text-warm-300 dark:text-navy-600'
                         }`}>
                           {status === 'completed' ? 'Done' : status === 'skipped' ? 'Skip' : '---'}
                         </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Quote */}
              <div className="bg-warm-100/50 dark:bg-navy-800 p-5 rounded-2xl relative">
                <span className="absolute top-2 left-3 text-4xl text-accent/20 font-serif leading-none">“</span>
                <p className="text-warm-600 dark:text-warm-300 italic text-sm text-center relative z-10 px-2">
                  {QUOTES[(selectedDayModal - 1) % QUOTES.length][lang]}
                </p>
                <span className="absolute bottom-[-10px] right-3 text-4xl text-accent/20 font-serif leading-none rotate-180">“</span>
              </div>

              {/* Reflection */}
              {logs[selectedDayModal]?.reflection ? (
                <div>
                   <h4 className="text-xs uppercase tracking-widest text-warm-400 dark:text-warm-500 mb-2 font-semibold">{t.addReflection[lang]}</h4>
                   <p className="text-warm-800 dark:text-warm-200 bg-white dark:bg-navy-800 p-4 rounded-xl text-sm leading-relaxed border border-warm-100 dark:border-navy-800 shadow-sm">
                     {logs[selectedDayModal].reflection}
                   </p>
                </div>
              ) : (
                <div className="text-center py-2">
                  <span className="text-xs text-warm-300 dark:text-navy-600 italic">No reflection recorded</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Journey;