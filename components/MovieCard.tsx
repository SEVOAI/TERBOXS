
import React from 'react';
import { Movie } from '../types';
import { Play, Star } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const categoryLabel = CATEGORIES.find(c => c.name === movie.category)?.label || movie.category;

  return (
    <div 
      onClick={onClick}
      className="group relative flex-shrink-0 w-[180px] md:w-[220px] cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
    >
      <div className="aspect-[2/3] overflow-hidden rounded-lg bg-zinc-900 border border-white/5 relative">
        <img 
          src={movie.posterUrl} 
          alt={movie.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <div className="flex items-center gap-1.5 mb-2 justify-end">
            <span className="text-[10px] font-bold text-white uppercase tracking-wider">تشغيل</span>
            <span className="bg-red-600 rounded-full p-2 glow-red">
              <Play className="w-3 h-3 fill-current text-white" />
            </span>
          </div>
        </div>
        <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded text-[10px] font-bold">
          <Star className="w-2.5 h-2.5 text-yellow-500 fill-current" /> {movie.rating}
        </div>
      </div>
      <div className="mt-3 space-y-1 text-right">
        <h4 className="text-sm font-semibold truncate group-hover:text-red-500 transition-colors">{movie.title}</h4>
        <div className="flex items-center justify-between text-[10px] font-medium text-zinc-500">
          <span>{categoryLabel}</span>
          <span>{movie.year}</span>
        </div>
      </div>
    </div>
  );
};
