
import React, { useState } from 'react';
import { Lock, ArrowLeft, X } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '0552860302') {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] text-right">
      <div className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md border border-white/5 relative">
        <button 
          onClick={onCancel}
          className="absolute top-4 left-4 text-zinc-500 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-red-600/10 rounded-full">
            <Lock className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">بوابة الـ admin</h2>
            <p className="text-zinc-500 text-sm">أدخل كلمة المرور للوصول إلى لوحة التحكم</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full pt-4 space-y-4">
            <input 
              autoFocus
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className={`
                w-full bg-white/5 border rounded-lg px-4 py-3 text-center text-xl tracking-widest focus:outline-none focus:ring-2 focus:ring-red-500 transition-all
                ${error ? 'border-red-600 animate-shake' : 'border-white/10'}
              `}
            />
            <button 
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95 glow-red"
            >
              <ArrowLeft className="w-4 h-4" /> فك القفل
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
