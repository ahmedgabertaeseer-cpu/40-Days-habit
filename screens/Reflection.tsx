import React, { useState } from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';
import { ChevronLeft } from 'lucide-react';

const Reflection: React.FC = () => {
  const { language, addReflection, currentDay, setView } = useStore();
  const [text, setText] = useState('');
  const t = UI_TEXT;
  const lang = language || 'en';

  const handleSave = () => {
    if (text.trim()) {
      addReflection(currentDay, text);
      setView('main');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-warm-50 dark:bg-warm-900 p-6">
      <div className="flex items-center mb-8 pt-4">
        <button 
           onClick={() => setView('main')}
           className="p-2 -ml-2 text-warm-500 dark:text-warm-400 hover:text-warm-900 dark:hover:text-warm-100"
        >
          <ChevronLeft className={lang === 'ar' ? 'rotate-180' : ''} />
        </button>
        <span className="text-lg font-medium ml-2 text-warm-900 dark:text-warm-100">
            {t.day[lang]} {currentDay}
        </span>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-warm-900 dark:text-warm-50">
        {t.reflectionPrompt[lang]}
      </h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 w-full p-4 bg-white dark:bg-warm-800 rounded-xl border border-warm-200 dark:border-warm-700 resize-none outline-none focus:border-accent text-warm-800 dark:text-warm-200 text-lg leading-relaxed mb-6 shadow-inner"
        placeholder="..."
      />

      <button
        onClick={handleSave}
        className="w-full py-4 bg-warm-900 dark:bg-warm-100 text-warm-50 dark:text-warm-900 rounded-xl font-medium shadow-md hover:opacity-90 transition-all"
      >
        {t.save[lang]}
      </button>
    </div>
  );
};

export default Reflection;
