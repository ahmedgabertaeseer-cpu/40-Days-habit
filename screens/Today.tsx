import React, { useState } from 'react';
import { useStore } from '../store';
import { QUOTES, UI_TEXT } from '../constants';
import * as Icons from 'lucide-react';
import { HabitStatus } from '../types';
import { LongPressButton } from '../components/LongPressButton';
import { Plus } from 'lucide-react';
import AddHabitModal from '../components/AddHabitModal';

const Today: React.FC = () => {
  const { 
    language, 
    name, 
    currentDay, 
    selectedHabitIds, 
    logs, 
    setHabitStatus, 
    setView,
    allHabits
  } = useStore();
  
  const [showAddModal, setShowAddModal] = useState(false);
  
  const lang = language || 'en';
  const t = UI_TEXT;
  
  const todayLog = logs[currentDay] || { habits: {} };
  const quoteIndex = (currentDay - 1) % QUOTES.length;
  const quote = QUOTES[quoteIndex];

  const IconComponent = (name: string) => {
    const Icon = (Icons as any)[name];
    return Icon ? <Icon size={20} /> : null;
  };

  const selectedHabits = allHabits.filter(h => selectedHabitIds.includes(h.id));
  
  const completedCount = selectedHabits.filter(
    h => todayLog.habits[h.id] === 'completed'
  ).length;

  const isAllHandled = selectedHabits.length > 0 && selectedHabits.every(
    h => todayLog.habits[h.id] !== undefined && todayLog.habits[h.id] !== 'pending'
  );

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-24 bg-warm-50 dark:bg-navy-900 animate-page-enter">
      {/* Header */}
      <div className="p-6 pt-10">
        <h1 className="text-2xl font-bold text-warm-900 dark:text-warm-50 transition-colors duration-300">
          {t.greeting[lang]} {name && `, ${name}`}
        </h1>
        <p className="text-warm-500 dark:text-warm-400 mt-1 transition-colors duration-300">
          {t.day[lang]} {currentDay} {t.of[lang]} 40
        </p>
      </div>

      {/* Quote */}
      <div className="px-6 mb-8 animate-fade-slide delay-100">
        <div className="bg-white dark:bg-navy-800 p-6 rounded-xl shadow-sm border border-warm-100 dark:border-navy-900 transition-colors duration-300">
          <p className="text-warm-800 dark:text-warm-200 font-medium italic text-center leading-relaxed">
            "{quote[lang]}"
          </p>
        </div>
      </div>

      {/* Habits List */}
      <div className="px-6 space-y-4">
        {selectedHabits.map((habit, index) => {
          const status = todayLog.habits[habit.id] as HabitStatus;
          const isCompleted = status === 'completed';
          const isSkipped = status === 'skipped';
          const delayClass = `delay-${Math.min((index + 2) * 100, 500)}`;

          return (
            <div 
              key={habit.id}
              className={`p-4 rounded-xl transition-all duration-300 border animate-fade-slide ${delayClass} ${
                isCompleted 
                  ? 'bg-accent/10 border-accent/20 dark:bg-accent/10 dark:border-accent/20' 
                  : isSkipped
                    ? 'bg-missed/10 border-missed/20 dark:bg-missed/10 dark:border-missed/20'
                    : 'bg-white dark:bg-navy-800 border-warm-100 dark:border-navy-900'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`font-medium transition-colors duration-300 ${
                  isCompleted ? 'text-accent-dark dark:text-accent' : 
                  isSkipped ? 'text-missed dark:text-warm-400' : 
                  'text-warm-900 dark:text-warm-100'
                }`}>
                  {habit.name[lang]}
                </span>
                <div className={`text-warm-400 transition-colors duration-300 ${isCompleted ? 'text-accent' : ''}`}>
                   {IconComponent(habit.icon)}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setHabitStatus(currentDay, habit.id, 'skipped')}
                  className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isSkipped
                      ? 'bg-missed text-white shadow-sm'
                      : 'bg-warm-100 dark:bg-navy-900 text-warm-500 dark:text-warm-400 hover:bg-warm-200 dark:hover:bg-navy-800'
                  }`}
                >
                  {t.notToday[lang]}
                </button>
                
                <LongPressButton
                  onComplete={() => setHabitStatus(currentDay, habit.id, 'completed')}
                  label={t.commit[lang]}
                  isCompleted={isCompleted}
                  className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isCompleted
                      ? 'bg-accent text-white shadow-sm'
                      : 'bg-warm-100 dark:bg-navy-900 text-warm-500 dark:text-warm-400 hover:bg-warm-200 dark:hover:bg-navy-800'
                  }`}
                />
              </div>
            </div>
          );
        })}

        {/* Add Habit Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full p-4 rounded-xl border-2 border-dashed border-warm-200 dark:border-navy-800 text-warm-400 dark:text-warm-600 hover:bg-warm-50 dark:hover:bg-navy-800 transition-all duration-300 flex items-center justify-center gap-2 animate-fade-slide delay-500"
        >
           <Plus size={20} />
           <span className="font-medium text-sm">{t.addHabit[lang]}</span>
        </button>
      </div>

      {/* Progress Text */}
      <div className="px-6 mt-6 mb-8 text-center animate-fade-in delay-500">
        <p className="text-warm-500 dark:text-warm-400 font-medium transition-colors duration-300">
          {completedCount} / {selectedHabits.length} {t.completed[lang]}
        </p>
      </div>

      {/* Reflection Trigger */}
      {isAllHandled && !todayLog.reflection && (
        <div className="px-6 pb-8 animate-fade-slide">
          <button
            onClick={() => setView('reflection')}
            className="w-full py-4 bg-warm-900 dark:bg-warm-100 text-warm-50 dark:text-navy-900 rounded-xl font-medium shadow-md hover:opacity-95 transition-all"
          >
            {t.addReflection[lang]}
          </button>
        </div>
      )}
       {isAllHandled && todayLog.reflection && (
        <div className="px-6 pb-8 animate-fade-slide">
           <div className="p-4 bg-warm-200 dark:bg-navy-800 rounded-xl transition-colors duration-300 border border-transparent dark:border-navy-900">
             <p className="text-sm text-warm-600 dark:text-warm-300 mb-1">{t.addReflection[lang]} (Saved)</p>
             <p className="text-warm-900 dark:text-warm-100 italic">"{todayLog.reflection}"</p>
           </div>
        </div>
      )}

      {showAddModal && <AddHabitModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
};

export default Today;