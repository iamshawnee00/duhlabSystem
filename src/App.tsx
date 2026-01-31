import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { SignUpScreen } from './components/SignUpScreen';
import { CommandCenter } from './components/CommandCenter';
import { MissionCreator } from './components/MissionCreator';
import { DCAIntelligence } from './components/DCAIntelligence';
import { Sidebar } from './components/Sidebar';

type Screen = 'login' | 'signup' | 'dashboard' | 'missions' | 'intelligence' | 'treasury' | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const handleSignUp = () => {
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  if (!isAuthenticated) {
    if (currentScreen === 'signup') {
      return <SignUpScreen onSignUp={handleSignUp} onShowLogin={() => setCurrentScreen('login')} />;
    }
    return <LoginScreen onLogin={handleLogin} onShowSignUp={() => setCurrentScreen('signup')} />;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar 
        currentScreen={currentScreen} 
        onNavigate={setCurrentScreen}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main className="main-content" style={{
        marginLeft: isSidebarCollapsed ? '80px' : 'var(--nav-width)',
        transition: 'margin-left 0.3s ease'
      }}>
        {currentScreen === 'dashboard' && <CommandCenter />}
        {currentScreen === 'missions' && <MissionCreator />}
        {currentScreen === 'intelligence' && <DCAIntelligence />}
        {currentScreen === 'treasury' && <div className="text-center text-[var(--text-secondary)] mt-12">Treasury Module Coming Soon...</div>}
        {currentScreen === 'settings' && <div className="text-center text-[var(--text-secondary)] mt-12">Settings Module Coming Soon...</div>}
      </main>
    </div>
  );
}