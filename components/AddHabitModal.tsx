import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { AVAILABLE_ICONS, UI_TEXT } from '../constants';
import { useStore } from '../store';
import { X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const AddHabitModal: React.FC<Props> = ({ onClose }) => {
  const { language, addCustomHabit } = useStore();
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Star');
  const t = UI_TEXT;
  const lang = language || 'en';

  const handleSave = () => {
    if (name.trim()) {
      addCustomHabit(name.trim(), selectedIcon);
      onClose();
    }
  };

  const IconComponent = (name: string) => {
    const Icon = (Icons as any)[name];
    return Icon ? <Icon size={20} /> : null;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-navy-800 w-full max-w-sm rounded-2xl shadow-xl overflow-hidden animate-fade-slide">
        <div className="p-4 border-b border-warm-100 dark:border-navy-900 flex justify-between items-center">
          <h3 className="text-lg font-bold text-warm-900 dark:text-warm-50">{t.addHabit[lang]}</h3>
          <button onClick={onClose} className="text-warm-400 hover:text-warm-600 dark:hover:text-warm-200">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-warm-500 dark:text-warm-400 mb-1 uppercase tracking-wide">
              {t.habitName[lang]}
            </label>
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-warm-50 dark:bg-navy-900 border border-warm-200 dark:border-navy-900 rounded-lg outline-none focus:border-accent text-warm-900 dark:text-warm-100 transition-colors"
              placeholder="..."
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-warm-500 dark:text-warm-400 mb-2 uppercase tracking-wide">
              {t.selectIcon[lang]}
            </label>
            <div className="grid grid-cols-7 gap-2">
              {AVAILABLE_ICONS.map(icon => (
                <button
                  key={icon}
                  onClick={() => setSelectedIcon(icon)}
                  className={`aspect-square flex items-center justify-center rounded-lg transition-all ${
                    selectedIcon === icon 
                      ? 'bg-accent text-white shadow-sm' 
                      : 'bg-warm-50 dark:bg-navy-900 text-warm-400 hover:bg-warm-100 dark:hover:bg-navy-800'
                  }`}
                >
                  {IconComponent(icon)}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
             <button
               onClick={handleSave}
               disabled={!name.trim()}
               className={`w-full py-3 rounded-xl font-medium transition-colors ${
                 name.trim() 
                   ? 'bg-warm-900 dark:bg-warm-100 text-warm-50 dark:text-navy-900 hover:opacity-95' 
                   : 'bg-warm-200 dark:bg-navy-900 text-warm-400 cursor-not-allowed'
               }`}
             >
               {t.add[lang]}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddHabitModal;