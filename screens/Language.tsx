import React from 'react';
import { useStore } from '../store';
import { Language as LangType } from '../types';

const Language: React.FC = () => {
  const { setLanguage, setView } = useStore();

  const handleSelect = (lang: LangType) => {
    setLanguage(lang);
    setTimeout(() => {
      setView('name');
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 bg-warm-50 dark:bg-warm-900">
      <h2 className="text-xl mb-8 font-medium text-warm-900 dark:text-warm-50">Select Language / اختر اللغة</h2>
      
      <div className="w-full max-w-xs space-y-4">
        <button
          onClick={() => handleSelect('en')}
          className="w-full py-4 bg-white dark:bg-warm-900 border border-warm-200 dark:border-warm-700 rounded-lg shadow-sm text-warm-900 dark:text-warm-100 hover:bg-warm-100 dark:hover:bg-warm-800 transition-colors"
        >
          English
        </button>
        <button
          onClick={() => handleSelect('ar')}
          className="w-full py-4 bg-white dark:bg-warm-900 border border-warm-200 dark:border-warm-700 rounded-lg shadow-sm text-warm-900 dark:text-warm-100 hover:bg-warm-100 dark:hover:bg-warm-800 transition-colors font-sans"
        >
          العربية
        </button>
      </div>
    </div>
  );
};

export default Language;
