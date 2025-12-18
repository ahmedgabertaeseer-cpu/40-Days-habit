import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { AppState, AppContextType, Language, HabitId, HabitStatus, Tab, AppView, Habit } from './types';
import { CYCLE_LENGTH, DEFAULT_HABITS, UI_TEXT } from './constants';

const STORAGE_KEY = '40days_habit_data_v4';

const INITIAL_STATE: AppState = {
  language: null,
  name: '',
  selectedHabitIds: [],
  customHabits: [],
  startDate: null,
  logs: {},
  theme: 'light',
  hasViewedSplash: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

// --- Audio & Haptic Utils ---
const playSuccessSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContext) {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    }
  } catch (e) {
    // Ignore audio errors
  }
};

const triggerHaptic = (type: 'selection' | 'success') => {
  if (navigator.vibrate) {
    if (type === 'selection') navigator.vibrate(10);
    if (type === 'success') navigator.vibrate([50, 30, 50]);
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...INITIAL_STATE, ...parsed, customHabits: parsed.customHabits || [] };
      }
      return INITIAL_STATE;
    } catch {
      return INITIAL_STATE;
    }
  });

  const [view, setView] = useState<AppView>('splash');
  const [currentTab, setTab] = useState<Tab>('home');
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  // Persistence
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Storage save failed", e);
    }
  }, [state]);

  // Install Prompt Listener
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  // View Routing Logic
  useEffect(() => {
    if (view === 'splash') return; 

    // If language is missing, force language screen
    if (!state.language) {
      if (view !== 'language') setView('language');
    } 
    // If name is missing and we haven't started, force name screen
    else if (!state.name && !state.startDate) {
        if (view !== 'name') setView('name');
    } 
    // If habits not selected (implied by checking setup flow logic), force habits
    else if (state.name !== undefined && !state.startDate) {
         if (view !== 'habits' && view !== 'name') setView('habits');
    } 
    // If setup complete (startDate exists), force main
    else if (state.startDate && (view === 'language' || view === 'name' || view === 'habits')) {
        setView('main');
    }
  }, [state.language, state.startDate, state.name, view]);

  // Theme & Direction
  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  useEffect(() => {
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.language || 'en';
  }, [state.language]);

  // Notifications permission
  useEffect(() => {
    if (state.startDate && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [state.startDate]);

  // Current Day Calculation
  const getCurrentDay = () => {
    if (!state.startDate) return 1;
    const now = new Date();
    const start = new Date(state.startDate);
    
    // Reset hours to compare dates only
    const currentMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startMs = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
    
    const diffTime = Math.abs(currentMs - startMs);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); 
    return Math.min(diffDays + 1, CYCLE_LENGTH);
  };

  const currentDay = getCurrentDay();
  
  const allHabits = useMemo(() => {
    return [...DEFAULT_HABITS, ...state.customHabits];
  }, [state.customHabits]);

  const setLanguage = (lang: Language) => {
    triggerHaptic('selection');
    setState(prev => ({ ...prev, language: lang }));
  };
  
  const setName = (name: string) => setState(prev => ({ ...prev, name }));
  
  const toggleHabitSelection = (id: HabitId) => {
    triggerHaptic('selection');
    setState(prev => {
      const isSelected = prev.selectedHabitIds.includes(id);
      return {
        ...prev,
        selectedHabitIds: isSelected 
          ? prev.selectedHabitIds.filter(hid => hid !== id)
          : [...prev.selectedHabitIds, id]
      };
    });
  };

  const addCustomHabit = (name: string, icon: string = 'Star') => {
    triggerHaptic('success');
    const newHabit: Habit = {
      id: `custom_${Date.now()}`,
      name: { en: name, ar: name },
      icon: icon
    };
    setState(prev => ({
      ...prev,
      customHabits: [...prev.customHabits, newHabit],
      selectedHabitIds: [...prev.selectedHabitIds, newHabit.id]
    }));
  };

  const completeSetup = () => {
    triggerHaptic('success');
    if (!state.startDate) {
      setState(prev => ({ ...prev, startDate: Date.now() }));
    }
    setView('main');
  };

  const setHabitStatus = (day: number, habitId: HabitId, status: HabitStatus) => {
    if (status === 'completed') {
      playSuccessSound();
      triggerHaptic('success');
    } else {
      triggerHaptic('selection');
    }

    setState(prev => ({
      ...prev,
      logs: {
        ...prev.logs,
        [day]: {
          ...prev.logs[day],
          habits: {
            ...(prev.logs[day]?.habits || {}),
            [habitId]: status
          }
        }
      }
    }));
  };

  const addReflection = (day: number, text: string) => {
    triggerHaptic('success');
    setState(prev => ({
      ...prev,
      logs: {
        ...prev.logs,
        [day]: {
          ...prev.logs[day],
          reflection: text
        }
      }
    }));
  };

  const resetJourney = () => {
    const lang = state.language || 'en';
    if (window.confirm(UI_TEXT.resetConfirm[lang])) {
        const freshState: AppState = { 
          ...INITIAL_STATE,
          language: state.language, 
          theme: state.theme,
          hasViewedSplash: true
        };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
        } catch(e) {
           console.error("Reset failed", e);
        }
        
        setState(freshState);
        setTab('home');
        setView('name');
    }
  };

  const toggleTheme = () => {
    triggerHaptic('selection');
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const installApp = async () => {
    if (!installPrompt) return;
    triggerHaptic('selection');
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
        setInstallPrompt(null);
    }
  };

  return (
    <AppContext.Provider value={{
      ...state,
      setLanguage,
      setName,
      toggleHabitSelection,
      completeSetup,
      setHabitStatus,
      addReflection,
      resetJourney,
      toggleTheme,
      addCustomHabit,
      currentDay,
      setTab,
      currentTab,
      view,
      setView,
      allHabits,
      installPrompt,
      installApp
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useStore must be used within AppProvider");
  return context;
};