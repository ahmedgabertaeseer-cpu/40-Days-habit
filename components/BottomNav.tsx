import React from 'react';
import { useStore } from '../store';
import { UI_TEXT } from '../constants';
import { Home as HomeIcon, LayoutGrid, Map, User } from 'lucide-react';
import { Tab } from '../types';

const BottomNav: React.FC = () => {
  const { currentTab, setTab, language } = useStore();
  const t = UI_TEXT;
  const lang = language || 'en';

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab, icon: any, label: string }) => {
    const isActive = currentTab === tab;
    return (
      <button
        onClick={() => setTab(tab)}
        className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors duration-300 ${
          isActive ? 'text-warm-900 dark:text-warm-50' : 'text-warm-400 dark:text-warm-500'
        }`}
      >
        <div className={`p-1 rounded-lg transition-colors duration-300 ${isActive ? 'bg-warm-200 dark:bg-navy-800' : ''}`}>
           <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
        </div>
        <span className="text-[10px] font-medium mt-1">{label}</span>
      </button>
    );
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-warm-50 dark:bg-navy-900 border-t border-warm-200 dark:border-navy-800 h-20 pb-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)] z-40 transition-colors duration-300">
      <div className="flex items-center h-full max-w-md mx-auto">
        <NavItem tab="home" icon={HomeIcon} label={t.home[lang]} />
        <NavItem tab="today" icon={LayoutGrid} label={t.today[lang]} />
        <NavItem tab="journey" icon={Map} label={t.journey[lang]} />
        <NavItem tab="profile" icon={User} label={t.profile[lang]} />
      </div>
    </div>
  );
};

export default BottomNav;