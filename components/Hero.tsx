
import React from 'react';
import { Play, Info } from 'lucide-react';
import { Movie } from '../types';
import { CATEGORIES } from '../constants';

interface HeroProps {
  movie?: Movie;
  onWatch: (movie: Movie) => void;
}

export const Hero: React.FC<HeroProps> = ({ movie, onWatch }) => {
  if (!movie) return null;

  const categoryLabel = CATEGORIES.find(c => c.name === movie.category)?.label || movie.category;

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-black via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      
      <div className="absolute bottom-24 right-6 md:right-12 max-w-2xl space-y-6 text-right">
        <div className="flex items-center justify-end gap-3">
          <span className="text-yellow-500 text-sm font-bold flex items-center gap-1">★ {movie.rating}</span>
          <span className="text-zinc-400 text-sm font-medium">{movie.year} • {categoryLabel}</span>
          <span className="bg-red-600 text-[10px] font-bold px-2 py-0.5 rounded tracking-widest uppercase">مميز</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">{movie.title}</h2>
        <p className="text-zinc-300 text-lg md:text-xl line-clamp-3 leading-relaxed">
          {movie.description}
        </p>
        <div className="flex items-center justify-end gap-4 pt-4">
          <button className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3 rounded-md flex items-center gap-2 transition-colors">
            <Info className="w-5 h-5" /> معلومات أكثر
          </button>
          <button 
            onClick={() => onWatch(movie)}
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 rounded-md flex items-center gap-2 transition-transform active:scale-95 glow-red"
          >
            <Play className="fill-current w-5 h-5" /> شاهد الآن
          </button>
        </div>
      </div>
    </div>
  );
};
