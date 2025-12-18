import React, { useEffect } from 'react';
import { useStore } from '../store';

const Splash: React.FC = () => {
  const { setView, language, startDate } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!language) setView('language');
      else if (!startDate) setView('name');
      else setView('main');
    }, 2000);
    return () => clearTimeout(timer);
  }, [language, startDate, setView]);

  return (
    <div className="flex items-center justify-center h-screen bg-warm-50 dark:bg-navy-900 animate-fade-in transition-colors duration-300">
      <h1 className="text-3xl font-bold text-warm-900 dark:text-warm-50 tracking-widest uppercase">
        40 Days Habit
      </h1>
    </div>
  );
};

export default Splash;