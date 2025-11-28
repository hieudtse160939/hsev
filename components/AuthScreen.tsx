import React, { useState } from 'react';
import { User, Lock, ArrowRight, Loader2, AlertCircle, Type } from 'lucide-react';
import { login, register } from '../services/authService';
import { User as UserType } from '../types';

interface AuthScreenProps {
  onLogin: (user: UserType) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let user;
      if (isLogin) {
        if (!username || !password) throw new Error("Please fill in all fields");
        user = await login(username, password);
      } else {
        if (!username || !password || !name) throw new Error("Please fill in all fields");
        user = await register(username, password, name);
      }
      onLogin(user);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side - Form */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center relative">
          <div className="mb-8">
            {/* Logo Image Placeholder - Ensure hoasen.png is in the root directory */}
            <img 
              src="hoasen.png" 
              alt="Hoa Sen Logo" 
              className="w-16 h-16 object-contain mb-6"
              onError={(e) => {
                // Fallback if image is missing
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
             {/* Fallback element in case image is not found yet */}
            <div className="hidden w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
              <span className="text-white font-bold text-xl">H</span>
            </div>

            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {isLogin ? 'Welcome Back!' : 'Create Account'}
            </h1>
            <p className="text-slate-500">
              {isLogin ? 'Enter your details to access your learning hub.' : 'Start your English mastery journey today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <div className="relative">
                  <Type className="absolute left-3 top-3 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="johndoe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Sign Up'} <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="text-indigo-600 font-bold hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>

          <div className="mt-auto pt-8 text-center">
             <p className="text-xs text-slate-400 font-medium">
               Tác giả: Hoa Sen K12 School - Duhi
             </p>
          </div>
        </div>

        {/* Right Side - Decorative */}
        <div className="hidden md:flex flex-1 bg-gradient-to-br from-indigo-600 to-purple-700 p-12 flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
             {/* Abstract pattern circles */}
             <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white blur-3xl"></div>
             <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-purple-400 blur-3xl"></div>
          </div>
          
          <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-4">Master English with the power of AI</h2>
             <p className="text-indigo-100 text-lg leading-relaxed">
               Join thousands of learners using Hoa Sen EngApp to improve their vocabulary, grammar, and conversation skills instantly.
             </p>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10">
               <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">💬</div>
               <div>
                 <p className="font-bold">Real-time Chat</p>
                 <p className="text-sm text-indigo-200">Practice with an AI Tutor</p>
               </div>
            </div>
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10">
               <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">📚</div>
               <div>
                 <p className="font-bold">Vocab Builder</p>
                 <p className="text-sm text-indigo-200">Customized word lists</p>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuthScreen;