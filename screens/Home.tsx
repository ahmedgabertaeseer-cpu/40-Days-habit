import React, { useState } from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';
import { LayoutGrid, Map, BookOpen, CheckCircle, Plus } from 'lucide-react';
import AddHabitModal from '../components/AddHabitModal';

const Home: React.FC = () => {
  const { 
    name, 
    language, 
    currentDay, 
    setTab, 
    setView, 
    selectedHabitIds, 
    logs,
    allHabits
  } = useStore();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const t = UI_TEXT;
  const lang = language || 'en';

  // Calculate Progress
  const todayLog = logs[currentDay] || { habits: {} };
  const selectedHabits = allHabits.filter(h => selectedHabitIds.includes(h.id));
  const completedCount = selectedHabits.filter(
    h => todayLog.habits[h.id] === 'completed'
  ).length;

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-24 bg-warm-50 dark:bg-navy-900 animate-page-enter">
      {/* Header */}
      <div className="p-6 pt-10 animate-fade-slide">
        <h1 className="text-2xl font-bold text-warm-900 dark:text-warm-50 transition-colors duration-300">
          {t.greeting[lang]} {name && `, ${name}`}
        </h1>
        <p className="text-warm-500 dark:text-warm-400 mt-1 transition-colors duration-300">
          {t.day[lang]} {currentDay} {t.of[lang]} 40
        </p>
      </div>

      {/* Quick Access Grid */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-6">
        {/* Today Card */}
        <button
          onClick={() => setTab('today')}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl shadow-sm border border-warm-100 dark:border-navy-900 text-left transition-all duration-300 hover:scale-[1.02] animate-fade-slide delay-100"
        >
          <div className="bg-warm-100 dark:bg-navy-900 w-10 h-10 rounded-full flex items-center justify-center mb-3 text-warm-900 dark:text-warm-100">
            <LayoutGrid size={20} />
          </div>
          <h3 className="font-bold text-warm-900 dark:text-warm-50 mb-1">{t.today[lang]}</h3>
          <p className="text-xs text-warm-500 dark:text-warm-400">{t.completeToday[lang]}</p>
        </button>

        {/* Habits Card */}
        <button
          onClick={() => setView('habits')}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl shadow-sm border border-warm-100 dark:border-navy-900 text-left transition-all duration-300 hover:scale-[1.02] animate-fade-slide delay-200"
        >
          <div className="bg-warm-100 dark:bg-navy-900 w-10 h-10 rounded-full flex items-center justify-center mb-3 text-warm-900 dark:text-warm-100">
            <CheckCircle size={20} />
          </div>
          <h3 className="font-bold text-warm-900 dark:text-warm-50 mb-1">{t.habitsList[lang]}</h3>
          <p className="text-xs text-warm-500 dark:text-warm-400">{t.manageHabits[lang]}</p>
        </button>

        {/* Journey Card */}
        <button
          onClick={() => setTab('journey')}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl shadow-sm border border-warm-100 dark:border-navy-900 text-left transition-all duration-300 hover:scale-[1.02] animate-fade-slide delay-300"
        >
          <div className="bg-warm-100 dark:bg-navy-900 w-10 h-10 rounded-full flex items-center justify-center mb-3 text-warm-900 dark:text-warm-100">
            <Map size={20} />
          </div>
          <h3 className="font-bold text-warm-900 dark:text-warm-50 mb-1">{t.journey[lang]}</h3>
          <p className="text-xs text-warm-500 dark:text-warm-400">{t.viewJourney[lang]}</p>
        </button>

        {/* Reflections Card */}
        <button
          onClick={() => setView('reflectionsHistory')}
          className="bg-white dark:bg-navy-800 p-5 rounded-2xl shadow-sm border border-warm-100 dark:border-navy-900 text-left transition-all duration-300 hover:scale-[1.02] animate-fade-slide delay-400"
        >
          <div className="bg-warm-100 dark:bg-navy-900 w-10 h-10 rounded-full flex items-center justify-center mb-3 text-warm-900 dark:text-warm-100">
            <BookOpen size={20} />
          </div>
          <h3 className="font-bold text-warm-900 dark:text-warm-50 mb-1">{t.reflections[lang]}</h3>
          <p className="text-xs text-warm-500 dark:text-warm-400">{t.viewReflections[lang]}</p>
        </button>
      </div>

      {/* Summary Section */}
      <div className="px-6 mb-6 animate-fade-slide delay-500">
         <div className="bg-warm-100/50 dark:bg-navy-800/50 p-6 rounded-2xl border border-warm-200 dark:border-navy-800">
            <h3 className="text-sm font-bold uppercase tracking-wide text-warm-500 dark:text-warm-400 mb-4">
              {t.progress[lang]}
            </h3>
            
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl font-bold text-warm-900 dark:text-warm-50">
                {completedCount} <span className="text-lg text-warm-400 dark:text-warm-600">/ {selectedHabits.length}</span>
              </span>
            </div>
            
            <p className="text-sm text-warm-600 dark:text-warm-300">
              {completedCount > 0 ? t.completed[lang] : t.noHabitsCompleted[lang]}
            </p>
         </div>
      </div>

      {/* Add Habit Entry */}
      <div className="px-6 pb-6 animate-fade-slide delay-500">
        <button
          onClick={() => setShowAddModal(true)}
          className="w-full p-4 rounded-xl bg-white dark:bg-navy-800 border-2 border-dashed border-warm-200 dark:border-navy-700 text-warm-500 dark:text-warm-400 hover:bg-warm-50 dark:hover:bg-navy-700 transition-all duration-300 flex items-center justify-center gap-2 group"
        >
           <div className="bg-warm-100 dark:bg-navy-900 p-1 rounded-full group-hover:scale-110 transition-transform">
             <Plus size={20} />
           </div>
           <span className="font-medium">{t.addHabit[lang]}</span>
        </button>
      </div>

      {showAddModal && <AddHabitModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
};

export default Home;