import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, ArrowRight, Mail, Lock, User, Loader2, Check } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

const LoginPage: React.FC = () => {
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, register, loginWithGoogle } = useGame();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    await loginWithGoogle();
    setLoading(false);
    navigate('/');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (mode === 'SIGNUP') {
      if (!formData.username || !formData.email || !formData.password) {
        setError("All fields are required");
        return;
      }
      const success = register(formData.username, formData.email, formData.password);
      if (success) {
        navigate('/');
      } else {
        setError("Email already registered");
      }
    } else {
      if (!formData.email || !formData.password) {
        setError("Please enter email and password");
        return;
      }
      // Pass rememberMe state to login
      const success = login(formData.email, formData.password, rememberMe);
      if (success) {
        navigate('/');
      } else {
        setError("Invalid email or password");
      }
    }
  };

  return (
    <div className="min-h-screen bg-psx-950 flex flex-col relative overflow-hidden text-white">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-psx-800/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-20%] w-[400px] h-[400px] bg-gold-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-md mx-auto z-10 w-full">
        
        {/* Header Logo */}
        <div className="flex flex-col items-center mb-8 animate-fade-in">
             <div className="relative mb-6">
                <div className="absolute inset-0 bg-gold-400/20 blur-xl rounded-full"></div>
                <div className="bg-gradient-to-br from-psx-800 to-psx-950 p-6 rounded-3xl border border-psx-700/50 shadow-2xl relative">
                   <TrendingUp className="w-12 h-12 text-gold-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                </div>
            </div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight text-center">
                Fin<span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500">Quest</span>
            </h1>
        </div>

        {/* Auth Card */}
        <div className="w-full bg-psx-900/50 backdrop-blur-md border border-psx-700/50 rounded-3xl p-6 shadow-xl animate-fade-in">
            
            {/* Toggle Switch */}
            <div className="flex bg-psx-950/50 p-1 rounded-xl mb-6 border border-psx-800">
                <button 
                    onClick={() => { setMode('LOGIN'); setError(''); }}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'LOGIN' ? 'bg-psx-800 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
                >
                    Log In
                </button>
                <button 
                    onClick={() => { setMode('SIGNUP'); setError(''); }}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'SIGNUP' ? 'bg-psx-800 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
                >
                    Sign Up
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                
                {mode === 'SIGNUP' && (
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-psx-300 ml-1">Username</label>
                        <div className="relative">
                            <User className="absolute left-4 top-3.5 w-5 h-5 text-psx-500" />
                            <input 
                                type="text"
                                placeholder="Trader Ali"
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                className="w-full bg-psx-950 border border-psx-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 placeholder-psx-700 transition-all"
                            />
                        </div>
                    </div>
                )}

                <div className="space-y-1">
                    <label className="text-xs font-bold text-psx-300 ml-1">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-3.5 w-5 h-5 text-psx-500" />
                        <input 
                            type="email"
                            placeholder="ali@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-psx-950 border border-psx-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 placeholder-psx-700 transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-psx-300 ml-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-3.5 w-5 h-5 text-psx-500" />
                        <input 
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            className="w-full bg-psx-950 border border-psx-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 placeholder-psx-700 transition-all"
                        />
                    </div>
                </div>

                {/* Remember Me & Forgot Password */}
                {mode === 'LOGIN' && (
                    <div className="flex items-center justify-between mt-2">
                        <button 
                            type="button"
                            onClick={() => setRememberMe(!rememberMe)}
                            className="flex items-center gap-2 group cursor-pointer"
                        >
                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${rememberMe ? 'bg-gold-500 border-gold-500' : 'bg-psx-950 border-psx-700 group-hover:border-gold-500'}`}>
                                {rememberMe && <Check className="w-3.5 h-3.5 text-psx-950" />}
                            </div>
                            <span className={`text-xs font-medium ${rememberMe ? 'text-white' : 'text-gray-400 group-hover:text-gold-400'}`}>Remember me</span>
                        </button>
                        
                        <button type="button" className="text-xs text-gold-400 hover:text-gold-300 font-medium hover:underline">
                            Forgot Password?
                        </button>
                    </div>
                )}

                {error && (
                    <div className="text-red-400 text-xs font-bold text-center bg-red-900/20 p-2 rounded-lg border border-red-900/50">
                        {error}
                    </div>
                )}

                <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-psx-950 font-bold py-3.5 rounded-xl shadow-lg shadow-gold-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4"
                >
                    {mode === 'LOGIN' ? 'Log In' : 'Create Account'} <ArrowRight className="w-5 h-5" />
                </button>
            </form>

            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-psx-800"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                    <span className="bg-psx-900 px-2 text-psx-400">Or continue with</span>
                </div>
            </div>

            <button 
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full bg-white text-gray-900 font-bold py-3.5 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait"
            >
                {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                        />
                        <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                        />
                        <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            fill="#FBBC05"
                        />
                        <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335"
                        />
                    </svg>
                )}
                <span>Google</span>
            </button>
        </div>

        <p className="mt-8 text-xs text-psx-400 text-center max-w-xs">
            By continuing, you agree to FinQuest's <span className="text-white underline cursor-pointer">Terms of Service</span> and <span className="text-white underline cursor-pointer">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;