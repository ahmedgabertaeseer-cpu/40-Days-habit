import React from 'react';
import { AppProvider, useStore } from './store';
import Splash from './screens/Splash';
import Language from './screens/Language';
import Name from './screens/Name';
import HabitSelection from './screens/HabitSelection';
import Today from './screens/Today';
import Journey from './screens/Journey';
import Profile from './screens/Profile';
import Reflection from './screens/Reflection';
import ReflectionsHistory from './screens/ReflectionsHistory';
import Home from './screens/Home';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const { view, currentTab } = useStore();

  const renderView = () => {
    switch (view) {
      case 'splash':
        return <Splash key="splash" />;
      case 'language':
        return <Language key="language" />;
      case 'name':
        return <Name key="name" />;
      case 'habits':
        return <HabitSelection key="habits" />;
      case 'reflection':
        return <Reflection key="reflection" />;
      case 'reflectionsHistory':
        return <ReflectionsHistory key="reflectionsHistory" />;
      case 'main':
        return (
          <div key="main" className="h-screen w-full max-w-md mx-auto relative bg-warm-50 dark:bg-navy-900 overflow-hidden flex flex-col animate-page-enter">
            <div className="flex-1 overflow-hidden relative">
              {currentTab === 'home' && <Home key="home" />}
              {currentTab === 'today' && <Today key="today" />}
              {currentTab === 'journey' && <Journey key="journey" />}
              {currentTab === 'profile' && <Profile key="profile" />}
            </div>
            <BottomNav />
          </div>
        );
      default:
        return <Splash key="default" />;
    }
  };

  return renderView();
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;