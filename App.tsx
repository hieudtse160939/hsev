
import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatTutor from './components/ChatTutor';
import VocabBuilder from './components/VocabBuilder';
import GrammarCheck from './components/GrammarCheck';
import PronunciationCheck from './components/PronunciationCheck';
import AuthScreen from './components/AuthScreen';
import { AppView, User } from './types';
import { getCurrentUser, logout } from './services/authService';

const Dashboard: React.FC<{ onChangeView: (view: AppView) => void; userName: string }> = ({ onChangeView, userName }) => (
  <div className="space-y-6 animate-fade-in">
    <div className="text-center py-10">
      <h1 className="text-4xl font-bold text-slate-900 mb-4">Hello, {userName}! 👋</h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto">
        Your personal AI-powered English learning assistant is ready. Choose a tool below to start practicing.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <button 
        onClick={() => onChangeView(AppView.CHAT)}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-indigo-300 transition-all text-left group"
      >
        <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
          <span className="text-2xl">💬</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">AI Chat Tutor</h3>
        <p className="text-slate-600 text-sm">Practice conversation with an intelligent AI that corrects you in real-time.</p>
      </button>

      <button 
        onClick={() => onChangeView(AppView.VOCABULARY)}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-purple-300 transition-all text-left group"
      >
        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
          <span className="text-2xl">📚</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Vocabulary</h3>
        <p className="text-slate-600 text-sm">Generate curated word lists based on themes you are interested in.</p>
      </button>

      <button 
        onClick={() => onChangeView(AppView.GRAMMAR)}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-emerald-300 transition-all text-left group"
      >
        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
          <span className="text-2xl">✍️</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Grammar Check</h3>
        <p className="text-slate-600 text-sm">Analyze your writing for errors and get detailed explanations.</p>
      </button>

      <button 
        onClick={() => onChangeView(AppView.PRONUNCIATION)}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-rose-300 transition-all text-left group"
      >
        <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-rose-600 transition-colors">
          <span className="text-2xl">🎙️</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Pronunciation</h3>
        <p className="text-slate-600 text-sm">Read sentences aloud and get AI feedback on your pronunciation.</p>
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setCurrentView(AppView.DASHBOARD);
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.CHAT:
        return <ChatTutor />;
      case AppView.VOCABULARY:
        return <VocabBuilder />;
      case AppView.GRAMMAR:
        return <GrammarCheck />;
      case AppView.PRONUNCIATION:
        return <PronunciationCheck />;
      default:
        return <Dashboard onChangeView={setCurrentView} userName={user?.name || 'Learner'} />;
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If not logged in, show Auth Screen
  if (!user) {
    return <AuthScreen onLogin={setUser} />;
  }

  // Main App Layout
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
           <div className="flex items-center gap-3">
             {/* Logo Image Placeholder - Ensure hoasen.png is in the root directory */}
             <img 
              src="hoasen.png" 
              alt="Hoa Sen Logo" 
              className="w-8 h-8 object-contain"
              onError={(e) => {
                // Fallback if image is missing
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
             {/* Fallback element in case image is not found yet */}
             <div className="hidden w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">H</span>
             </div>
             <span className="font-bold text-slate-800">Hoa Sen EngApp</span>
           </div>
           <button onClick={() => setIsMobileOpen(true)} className="text-slate-600">
             <Menu size={24} />
           </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto h-full">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
