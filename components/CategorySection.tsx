
import React from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import { ChevronLeft } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface CategorySectionProps {
  title: string;
  description: string;
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ title, description, movies, onMovieSelect }) => {
  const category = CATEGORIES.find(c => c.name === title);
  const arabicTitle = category?.label || title;
  const arabicDesc = category?.description || description;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <div className="text-right">
          <h3 className="text-2xl font-bold flex items-center justify-end gap-2 text-white/90">
            {arabicTitle} <ChevronLeft className="w-5 h-5 text-red-600" />
          </h3>
          <p className="text-zinc-500 text-sm max-w-xl">{arabicDesc}</p>
        </div>
        <button className="text-xs font-semibold text-red-500 hover:underline">عرض الكل</button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 px-2 scroll-smooth flex-row-reverse">
        {movies.map((movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onClick={() => onMovieSelect(movie)} 
          />
        ))}
      </div>
    </section>
  );
};
