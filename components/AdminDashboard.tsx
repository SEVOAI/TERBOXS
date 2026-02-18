
import React, { useState, useRef } from 'react';
import { Plus, Trash2, ArrowRight, Upload, Database, Settings, Link, FileVideo, CheckCircle2, Edit3, Code, Send, X, HardDrive, Users, Eye } from 'lucide-react';
import { Movie, CategoryType, LanguageType } from '../types';
import { CATEGORIES } from '../constants';

interface AdminDashboardProps {
  movies: Movie[];
  stats: { views: number; visitors: number };
  onAddMovie: (movie: Movie) => void;
  onUpdateMovie: (movie: Movie) => void;
  onDeleteMovie: (id: string) => void;
  onBack: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ movies, stats, onAddMovie, onUpdateMovie, onDeleteMovie, onBack }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [editingMovieId, setEditingMovieId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<'add' | 'update' | null>(null);
  const [videoSource, setVideoSource] = useState<'url' | 'file'>('url');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<Partial<Movie>>({
    category: 'Action',
    language: 'Foreign',
    rating: 8.0,
    year: 2024,
    servers: ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'Server 5'],
    trailerUrl: ''
  });

  const TOTAL_CAPACITY_MB = 1000000000;
  const MB_PER_MOVIE = 2500;
  const currentUsageMB = 750000000 + (movies.length * MB_PER_MOVIE);
  const usagePercentage = (currentUsageMB / TOTAL_CAPACITY_MB) * 100;

  const extractSrcFromInput = (input: string) => {
    if (input.includes('<iframe')) {
      const match = input.match(/src="([^"]+)"/);
      return match ? match[1] : input;
    }
    if (input.includes('youtube.com/watch?v=') || input.includes('youtu.be/')) {
      let videoId = '';
      if (input.includes('watch?v=')) videoId = input.split('watch?v=')[1].split('&')[0];
      else videoId = input.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    }
    return input;
  };

  const handleEditClick = (movie: Movie) => {
    setFormData(movie);
    setEditingMovieId(movie.id);
    setVideoSource('url');
    setIsAdding(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const processedUrl = extractSrcFromInput(formData.videoUrl || '');
    if (formData.title && formData.posterUrl && processedUrl) {
      if (editingMovieId) {
        onUpdateMovie({ ...formData as Movie, videoUrl: processedUrl, id: editingMovieId });
        setShowToast('update');
      } else {
        onAddMovie({
          id: Math.random().toString(36).substr(2, 9),
          title: formData.title || '',
          description: formData.description || '',
          posterUrl: formData.posterUrl || '',
          videoUrl: processedUrl,
          rating: Number(formData.rating) || 0,
          category: (formData.category as CategoryType) || 'Action',
          language: (formData.language as LanguageType) || 'Foreign',
          year: Number(formData.year) || 2024,
          servers: formData.servers || []
        });
        setShowToast('add');
      }
      setIsAdding(false);
      setEditingMovieId(null);
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 text-right relative">
      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-zinc-900 w-full max-w-lg rounded-3xl border border-white/10 shadow-2xl p-8 space-y-8">
            <div className="flex items-center justify-between flex-row-reverse border-b border-white/5 pb-4">
              <h3 className="text-2xl font-black flex items-center gap-2">إعدادات النظام <Settings className="w-6 h-6 text-red-600" /></h3>
              <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-white/5 rounded-full"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-4">
                <div className="flex justify-between items-center flex-row-reverse">
                  <span className="text-sm font-bold text-zinc-400">مساحة التخزين الكلية</span>
                  <HardDrive className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="text-3xl font-black">1,000,000,000 MB</div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div style={{ width: `${usagePercentage}%` }} className="h-full bg-red-600 glow-red"></div>
                </div>
                <p className="text-[10px] text-zinc-500 font-bold uppercase">تم استهلاك {usagePercentage.toFixed(4)}% من المليار ميجابايت</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                  <Users className="w-5 h-5 text-blue-500 mb-2 mr-auto" />
                  <span className="block text-xs text-zinc-500 font-bold">إجمالي الزوار</span>
                  <span className="text-2xl font-black">{stats.visitors}</span>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                  <Eye className="w-5 h-5 text-green-500 mb-2 mr-auto" />
                  <span className="block text-xs text-zinc-500 font-bold">إجمالي المشاهدات</span>
                  <span className="text-2xl font-black">{stats.views}</span>
                </div>
              </div>
            </div>

            <button onClick={() => setShowSettings(false)} className="w-full bg-red-600 py-4 rounded-xl font-black glow-red">إغلاق الإعدادات</button>
          </div>
        </div>
      )}

      {showToast && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[200] ${showToast === 'add' ? 'bg-green-600' : 'bg-blue-600'} text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-bounce font-bold`}>
          <CheckCircle2 className="w-5 h-5" />
          <span>تم الحفظ بنجاح!</span>
        </div>
      )}

      <div className="flex items-center justify-between flex-row-reverse bg-zinc-900/50 p-4 rounded-2xl border border-white/5 backdrop-blur-sm sticky top-20 z-40">
        <div className="flex items-center gap-4 flex-row-reverse">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full"><ArrowRight className="w-5 h-5" /></button>
          <div className="flex flex-col items-end">
             <h2 className="text-2xl font-black">لوحة تحكم TERBOX</h2>
             <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">إدارة المحتوى والبث</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowSettings(true)} className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold border border-white/5 transition-all"><Settings className="w-4 h-4 text-zinc-400" /> الإعدادات</button>
          <button onClick={() => { setEditingMovieId(null); setIsAdding(true); }} className="bg-red-600 hover:bg-red-700 px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm font-black glow-red shadow-lg shadow-red-600/20"><Plus className="w-5 h-5" /> نشر فيلم جديد</button>
        </div>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-white/5 flex items-center justify-between flex-row-reverse">
          <h3 className="font-bold flex items-center gap-2 flex-row-reverse"><Database className="w-4 h-4 text-red-600" /> مكتبة الأفلام</h3>
          <span className="bg-red-600/20 text-red-500 px-3 py-1 rounded-full text-sm font-black">{movies.length} فيلم</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead>
              <tr className="bg-white/5 text-zinc-500 uppercase text-[10px] tracking-widest font-bold">
                <th className="px-6 py-4">العنوان</th>
                <th className="px-6 py-4">القسم</th>
                <th className="px-6 py-4">التصنيف</th>
                <th className="px-6 py-4 text-left">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {movies.map(movie => (
                <tr key={movie.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-bold flex items-center gap-3 flex-row-reverse">
                    <img src={movie.posterUrl} className="w-10 h-14 object-cover rounded" alt="" />
                    <span className="truncate max-w-[150px]">{movie.title}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-black ${movie.language === 'Arabic' ? 'bg-green-600/20 text-green-500' : 'bg-blue-600/20 text-blue-500'}`}>
                      {movie.language === 'Arabic' ? 'عربي' : 'أجنبي'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">{CATEGORIES.find(c => c.name === movie.category)?.label}</td>
                  <td className="px-6 py-4 text-left">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEditClick(movie)} className="p-2 bg-white/5 rounded-lg text-blue-500"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => onDeleteMovie(movie.id)} className="p-2 bg-white/5 rounded-lg text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-zinc-900 w-full max-w-2xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl text-right">
            <div className="p-6 border-b border-white/5 flex items-center justify-between flex-row-reverse bg-zinc-950">
              <h3 className="text-xl font-black">{editingMovieId ? 'تعديل الفيلم' : 'نشر فيلم جديد'}</h3>
              <button onClick={() => { setIsAdding(false); setEditingMovieId(null); }} className="text-zinc-500 hover:text-white p-2">
                <Plus className="rotate-45 w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-2 gap-5 max-h-[80vh] overflow-y-auto no-scrollbar">
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">اسم الفيلم</label>
                <input type="text" required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 text-right" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">القسم الرئيسي</label>
                <select className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 font-bold text-right" value={formData.language} onChange={e => setFormData({...formData, language: e.target.value as LanguageType})}>
                  <option value="Arabic">عربي</option>
                  <option value="Foreign">أجنبي</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">التصنيف الفرعي</label>
                <select className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 font-bold text-right" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as CategoryType})}>
                  {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.label}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">التقييم</label>
                <input type="number" step="0.1" required value={formData.rating} onChange={e => setFormData({...formData, rating: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-bold" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">سنة الإصدار</label>
                <input type="number" required value={formData.year} onChange={e => setFormData({...formData, year: Number(e.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-bold" />
              </div>
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">رابط البوستر</label>
                <input type="url" required value={formData.posterUrl || ''} onChange={e => setFormData({...formData, posterUrl: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-left" placeholder="https://..." />
              </div>
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">رابط الفيديو (Iframe/Youtube)</label>
                <textarea required value={formData.videoUrl || ''} onChange={e => setFormData({...formData, videoUrl: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 text-left font-mono text-sm h-32 resize-none" placeholder='رابط يوتيوب أو كود iframe...' />
              </div>
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase">وصف الفيلم</label>
                <textarea rows={3} required value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-red-500 resize-none text-right" />
              </div>
              <div className="col-span-2 pt-4">
                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl glow-red shadow-2xl shadow-red-600/30 text-xl flex items-center justify-center gap-3">
                   {editingMovieId ? 'تحديث البيانات' : 'نشر الفيلم الآن'}
                   <Send className="w-6 h-6" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
