
import React, { useState } from 'react';
import { X, Mail, Lock, LogIn, User, ShieldCheck, Flame, Stars } from 'lucide-react';

interface UserProfileProps {
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string; avatar: string }) => void;
  currentUser: { name: string; email: string; avatar: string } | null;
}

export const UserProfile: React.FC<UserProfileProps> = ({ onClose, onLoginSuccess, currentUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // التحقق من صحة التنسيق فقط
    setTimeout(() => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (emailRegex.test(email)) {
        // استخراج الاسم من البريد الإلكتروني لجعل الحساب يبدو شخصياً
        const namePart = email.split('@')[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

        onLoginSuccess({
          name: formattedName,
          email: email,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${namePart}`
        });
      } else {
        // إذا كان البريد مكتوباً بصيغة خاطئة
        setError('يرجى إدخال بريد إلكتروني صحيح (مثال: user@mail.com)');
      }
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 backdrop-blur-xl animate-in fade-in duration-500">
      {/* Animated Fire Background Overlay */}
      <div className="absolute inset-0 bg-black/60 overflow-hidden pointer-events-none">
        <div className="fire-container absolute bottom-0 left-0 right-0 h-64 opacity-30 blur-2xl"></div>
      </div>

      <div className="relative w-full max-w-md bg-zinc-900/90 border border-yellow-500/30 rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(239,68,68,0.3)] text-right">
        {/* Decorative Top Border */}
        <div className="h-2 w-full bg-gradient-to-r from-red-600 via-yellow-500 to-red-600"></div>
        
        <button onClick={onClose} className="absolute top-6 left-6 p-2 text-zinc-500 hover:text-white bg-white/5 rounded-full transition-all">
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 pt-12">
          {currentUser ? (
            <div className="text-center space-y-6 animate-in slide-in-from-bottom-4">
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-tr from-red-600 to-yellow-500 rounded-full blur-lg opacity-50 animate-pulse"></div>
                <img src={currentUser.avatar} alt="Avatar" className="relative w-32 h-32 rounded-full border-4 border-yellow-500/50 shadow-2xl" />
                <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-4 border-zinc-900"></div>
              </div>
              <div>
                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">
                  أهلاً بك، {currentUser.name}
                </h2>
                <p className="text-zinc-500 font-medium mt-1">{currentUser.email}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <span className="block text-[10px] text-zinc-500 uppercase font-bold">حالة الحساب</span>
                  <span className="text-yellow-500 font-black">نشط • VIP</span>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                  <span className="block text-[10px] text-zinc-500 uppercase font-bold">النقاط</span>
                  <span className="text-red-500 font-black">3,120 XP</span>
                </div>
              </div>
              <button onClick={onClose} className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-2xl font-black transition-all glow-red">
                استمرار في المشاهدة
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="text-center">
                <div className="inline-flex p-4 bg-red-600/10 rounded-3xl mb-4 border border-red-600/20 shadow-inner">
                  <Flame className="w-10 h-10 text-red-600 animate-bounce" />
                </div>
                <h2 className="text-3xl font-black text-white">دخول النخبة</h2>
                <p className="text-zinc-500 text-sm mt-2">سجل بأي بريد إلكتروني للدخول فوراً</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 mr-2 flex items-center justify-end gap-1">
                    البريد الإلكتروني <Mail className="w-3 h-3" />
                  </label>
                  <input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-yellow-500 focus:outline-none text-left font-medium transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 mr-2 flex items-center justify-end gap-1">
                    كلمة المرور <Lock className="w-3 h-3" />
                  </label>
                  <input 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="اكتب أي شيء هنا"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-yellow-500 focus:outline-none text-left tracking-tight transition-all text-sm"
                  />
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-xl text-center font-bold animate-shake">
                    {error}
                  </div>
                )}

                <button 
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-red-600 to-yellow-600 hover:from-red-700 hover:to-yellow-700 text-white py-5 rounded-2xl font-black text-lg transition-all active:scale-95 shadow-2xl flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? 'جاري الدخول...' : 'تسجيل دخول آمن'}
                  <LogIn className="w-5 h-5" />
                </button>
              </form>

              <p className="text-center text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                التجربة الفاخرة تبدأ من هنا • <Stars className="inline w-3 h-3 text-yellow-500" /> •
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .fire-container {
          background: radial-gradient(circle at bottom, #ff4d00, transparent 70%);
          animation: flame-flicker 2s infinite alternate ease-in-out;
        }
        @keyframes flame-flicker {
          0% { transform: scaleY(1) translateY(0); opacity: 0.2; }
          100% { transform: scaleY(1.2) translateY(-10px); opacity: 0.4; }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
};
