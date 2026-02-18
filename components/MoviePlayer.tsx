
import React, { useState } from 'react';
import { X, Server, Download, Share2, Info, Youtube } from 'lucide-react';
import { Movie } from '../types';
import { CATEGORIES } from '../constants';

interface MoviePlayerProps {
  movie: Movie;
  onClose: () => void;
}

export const MoviePlayer: React.FC<MoviePlayerProps> = ({ movie, onClose }) => {
  const [activeServer, setActiveServer] = useState(0);

  // Check if it's an embed or YouTube link
  const isEmbed = movie.videoUrl.includes('embed') || 
                  movie.videoUrl.includes('iframe') || 
                  movie.videoUrl.includes('player') ||
                  movie.videoUrl.includes('stream') ||
                  movie.videoUrl.includes('youtube.com') ||
                  movie.videoUrl.includes('peytonepre.com');
                  
  const categoryLabel = CATEGORIES.find(c => c.name === movie.category)?.label || movie.category;

  return (
    <div className="fixed inset-0 z-[100] bg-black/98 flex flex-col backdrop-blur-md animate-in fade-in zoom-in duration-300 text-right">
      <header className="p-4 flex flex-row-reverse items-center justify-between border-b border-white/10 bg-black/80">
        <div className="flex flex-row-reverse items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-lg font-bold">{movie.title}</h2>
            <p className="text-xs text-red-500 font-bold uppercase tracking-widest">
              {movie.language === 'Arabic' ? 'بث عربي متميز' : 'World Cinema Stream'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {movie.trailerUrl && (
            <a 
              href={movie.trailerUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-1.5 bg-red-600 hover:bg-red-700 rounded text-sm font-bold transition-all"
            >
              <Youtube className="w-4 h-4" /> شاهد الإعلان
            </a>
          )}
          <button className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-white/5 hover:bg-white/10 rounded text-sm font-medium transition-colors">
            <Download className="w-4 h-4" /> تحميل
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Video Container */}
          <div className="aspect-video bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl relative border border-white/5 glow-red group">
            {isEmbed ? (
              <iframe
                src={movie.videoUrl}
                className="w-full h-full border-0"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                title={movie.title}
                // No sandbox to allow external players & YouTube functionality
              />
            ) : (
              <video 
                key={`${movie.id}-${activeServer}`}
                src={movie.videoUrl} 
                controls 
                autoPlay
                className="w-full h-full object-contain"
              />
            )}
          </div>

          {/* Server Selection */}
          <div className="bg-zinc-900/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
            <div className="flex items-center justify-end gap-2 mb-6">
              <h3 className="text-lg font-bold uppercase tracking-tight">اختر سيرفر المشاهدة</h3>
              <Server className="w-5 h-5 text-red-600" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 flex-row-reverse">
              {movie.servers.slice(0, 5).map((server, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveServer(idx)}
                  className={`
                    flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all
                    ${activeServer === idx 
                      ? 'bg-red-600 text-white shadow-lg glow-red' 
                      : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white'}
                  `}
                >
                  سيرفر {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pb-12">
            <div className="flex items-center justify-end gap-4">
              <div className="flex flex-col items-end">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">التقييم</span>
                <span className="text-yellow-500 font-black">★ {movie.rating}</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col items-end">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">اللغة</span>
                <span className="text-white font-medium">{movie.language === 'Arabic' ? 'عربي' : 'أجنبي'}</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col items-end">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">التصنيف</span>
                <span className="text-white font-medium">{categoryLabel}</span>
              </div>
            </div>
            <p className="text-zinc-300 leading-relaxed text-lg max-w-4xl mr-auto font-medium">
              {movie.description}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
