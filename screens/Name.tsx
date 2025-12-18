import React, { useState } from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';

const Name: React.FC = () => {
  const { setName, setView, language } = useStore();
  const [localName, setLocalName] = useState('');
  const t = UI_TEXT;
  const lang = language || 'en';

  const handleContinue = () => {
    setName(localName);
    setView('habits');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen p-6 bg-warm-50 dark:bg-warm-900">
      <div className="w-full max-w-md space-y-8">
        <h2 className="text-2xl font-medium text-center text-warm-900 dark:text-warm-50">
          {t.whatName[lang]}
        </h2>
        
        <input
          type="text"
          value={localName}
          onChange={(e) => setLocalName(e.target.value)}
          className="w-full p-4 text-center bg-white dark:bg-warm-800 border-b-2 border-warm-200 dark:border-warm-700 focus:border-accent outline-none text-xl rounded-t-lg transition-colors text-warm-900 dark:text-warm-100"
          placeholder="..."
          autoFocus
        />

        <button
          onClick={handleContinue}
          className="w-full py-4 mt-8 bg-warm-900 dark:bg-warm-700 text-warm-50 rounded-lg hover:opacity-90 transition-opacity font-medium"
        >
          {t.continue[lang]}
        </button>
      </div>
    </div>
  );
};

export default Name;
