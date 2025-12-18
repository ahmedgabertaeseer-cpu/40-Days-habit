export type Language = 'en' | 'ar';

export type AppView = 'splash' | 'language' | 'name' | 'habits' | 'main' | 'reflection' | 'reflectionsHistory';

export type Tab = 'home' | 'today' | 'journey' | 'profile';

export type HabitId = string;

export interface Habit {
  id: HabitId;
  name: Record<Language, string>;
  icon: string;
}

export type HabitStatus = 'pending' | 'completed' | 'skipped';

export interface DayLog {
  habits: Record<HabitId, HabitStatus>;
  reflection?: string;
}

export interface AppState {
  language: Language | null;
  name: string;
  selectedHabitIds: HabitId[];
  customHabits: Habit[];
  startDate: number | null; // Timestamp
  logs: Record<number, DayLog>; // Key is day number (1-40)
  theme: 'light' | 'dark';
  hasViewedSplash: boolean;
}

export interface AppContextType extends AppState {
  setLanguage: (lang: Language) => void;
  setName: (name: string) => void;
  toggleHabitSelection: (id: HabitId) => void;
  completeSetup: () => void;
  setHabitStatus: (day: number, habitId: HabitId, status: HabitStatus) => void;
  addReflection: (day: number, text: string) => void;
  resetJourney: () => void;
  toggleTheme: () => void;
  setTab: (tab: Tab) => void;
  addCustomHabit: (name: string, icon?: string) => void;
  installApp: () => void;
  currentTab: Tab;
  view: AppView;
  setView: (view: AppView) => void;
  currentDay: number;
  allHabits: Habit[];
  installPrompt: any;
}