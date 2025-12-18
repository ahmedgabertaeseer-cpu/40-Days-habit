import React from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';
import * as Icons from 'lucide-react';
import { Habit } from '../types';
import { Plus } from 'lucide-react';
import AddHabitModal from '../components/AddHabitModal';

const HabitSelection: React.FC = () => {
  const { selectedHabitIds, toggleHabitSelection, completeSetup, language, allHabits, startDate } = useStore();
  const [showAddModal, setShowAddModal] = React.useState(false);
  const t = UI_TEXT;
  const lang = language || 'en';

  const IconComponent = (name: string) => {
    const Icon = (Icons as any)[name];
    return Icon ? <Icon size={24} /> : null;
  };

  return (
    <div className="flex flex-col h-screen bg-warm-50 dark:bg-navy-900 animate-page-enter">
      <div className="p-6 pt-10">
        <h2 className="text-2xl font-medium text-center mb-2 text-warm-900 dark:text-warm-50">
          {t.selectHabits[lang]}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {allHabits.map((habit: Habit, index) => {
            const isSelected = selectedHabitIds.includes(habit.id);
            const delayClass = `delay-${Math.min((index + 1) * 100, 500)}`;
            return (
              <button
                key={habit.id}
                onClick={() => toggleHabitSelection(habit.id)}
                className={`aspect-square flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 animate-fade-slide ${delayClass} ${
                  isSelected 
                    ? 'bg-accent text-white dark:bg-accent-dark shadow-md' 
                    : 'bg-white dark:bg-navy-800 text-warm-900 dark:text-warm-200 border border-transparent hover:border-warm-200 dark:hover:border-navy-700'
                }`}
              >
                <div className="mb-3">
                  {IconComponent(habit.icon)}
                </div>
                <span className="font-medium text-sm text-center">
                  {habit.name[lang]}
                </span>
              </button>
            );
          })}
          
          {/* Add New Habit Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="aspect-square flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 bg-warm-100 dark:bg-navy-800/50 text-warm-500 dark:text-warm-400 hover:bg-warm-200 dark:hover:bg-navy-800 border-2 border-dashed border-warm-200 dark:border-navy-700 animate-fade-slide delay-500"
          >
            <div className="mb-3">
              <Plus size={24} />
            </div>
            <span className="font-medium text-sm">
              {lang === 'ar' ? 'إضافة' : 'Add'}
            </span>
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-warm-50 via-warm-50 to-transparent dark:from-navy-900 dark:via-navy-900">
        <button
          onClick={completeSetup}
          disabled={selectedHabitIds.length === 0}
          className={`w-full py-4 rounded-lg font-medium transition-all duration-300 shadow-lg ${
            selectedHabitIds.length > 0
              ? 'bg-warm-900 dark:bg-warm-100 text-warm-50 dark:text-navy-900 hover:scale-[1.02]'
              : 'bg-warm-200 dark:bg-navy-800 text-warm-400 cursor-not-allowed'
          }`}
        >
          {startDate ? (lang === 'ar' ? 'حفظ' : 'Save & Back') : t.continue[lang]}
        </button>
      </div>
      
      {showAddModal && <AddHabitModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
};

export default HabitSelection;