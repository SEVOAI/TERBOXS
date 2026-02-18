
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { MoviePlayer } from './components/MoviePlayer';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLogin } from './components/AdminLogin';
import { MovieCard } from './components/MovieCard';
import { UserProfile } from './components/UserProfile';
import { Movie, CategoryType, LanguageType } from './types';
import { CATEGORIES } from './constants';

type ViewType = 'home' | 'movies' | 'categories' | 'latest' | 'arabic' | 'foreign';

const App: React.FC = () => {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; avatar: string } | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [view, setView] = useState<ViewType>('home');
  const [selectedCatFilter, setSelectedCatFilter] = useState<CategoryType | 'All'>('All');
  
  const [stats, setStats] = useState({ views: 0, visitors: 0 });

  useEffect(() => {
    // Sync User
    const savedUser = localStorage.getItem('terbox_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    // Sync Movies
    const savedMovies = localStorage.getItem('terbox_movies');
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies));
    } else {
      const mockMovies: Movie[] = [
        {
          id: '1',
          title: 'The Crimson Void',
          description: 'فيلم إثارة نفسية يتخطى حدود الواقع والجنون في عالم يمكن أن تقتل فيه الأحلام.',
          posterUrl: 'https://picsum.photos/id/10/800/1200',
          videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          rating: 8.5,
          category: 'Thriller',
          language: 'Foreign',
          year: 2024,
          servers: ['Server 1', 'Server 2', 'Server 3', 'Server 4', 'Server 5']
        }
      ];
      setMovies(mockMovies);
      localStorage.setItem('terbox_movies', JSON.stringify(mockMovies));
    }

    const storedViews = Number(localStorage.getItem('terbox_total_views') || 0);
    const storedVisitors = Number(localStorage.getItem('terbox_total_visitors') || 0);
    
    const newVisitors = storedVisitors + 1;
    localStorage.setItem('terbox_total_visitors', String(newVisitors));
    setStats({ views: storedViews, visitors: newVisitors });
  }, []);

  const handleWatchMovie = (movie: Movie) => {
    const newViews = stats.views + 1;
    localStorage.setItem('terbox_total_views', String(newViews));
    setStats(prev => ({ ...prev, views: newViews }));
    setSelectedMovie(movie);
  };

  const handleLoginSuccess = (user: { name: string; email: string; avatar: string }) => {
    setCurrentUser(user);
    localStorage.setItem('terbox_user', JSON.stringify(user));
  };

  const handleAddMovie = (newMovie: Movie) => {
    const updatedMovies = [...movies, newMovie];
    setMovies(updatedMovies);
    localStorage.setItem('terbox_movies', JSON.stringify(updatedMovies));
  };

  const handleUpdateMovie = (updatedMovie: Movie) => {
    const updatedMovies = movies.map(m => m.id === updatedMovie.id ? updatedMovie : m);
    setMovies(updatedMovies);
    localStorage.setItem('terbox_movies', JSON.stringify(updatedMovies));
  };

  const handleDeleteMovie = (id: string) => {
    const updatedMovies = movies.filter(m => m.id !== id);
    setMovies(updatedMovies);
    localStorage.setItem('terbox_movies', JSON.stringify(updatedMovies));
  };

  const handleNavigate = (newView: ViewType) => {
    setView(newView);
    setIsAdminOpen(false);
    setSelectedCatFilter('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredMovies = useMemo(() => {
    let result = movies;
    if (view === 'arabic') result = result.filter(m => m.language === 'Arabic');
    if (view === 'foreign') result = result.filter(m => m.language === 'Foreign');
    if (view === 'latest') result = [...result].sort((a, b) => b.year - a.year);
    if (selectedCatFilter !== 'All') result = result.filter(m => m.category === selectedCatFilter);
    return result;
  }, [movies, view, selectedCatFilter]);

  return (
    <div className="min-h-screen pb-20 text-right">
      <Header 
        onAdminClick={() => setIsAdminOpen(true)} 
        onProfileClick={() => setIsProfileOpen(true)}
        onNavigate={handleNavigate}
        currentView={view}
        currentUser={currentUser}
      />
      
      {!isAdminOpen ? (
        <div className="animate-in fade-in duration-700">
          {view === 'home' && (
            <>
              <Hero movie={movies[movies.length - 1]} onWatch={handleWatchMovie} />
              <main className="px-6 md:px-12 py-8 space-y-12">
                <section>
                  <h2 className="text-3xl font-black mb-6 flex items-center justify-end gap-2">
                    أفلام عربية <span className="w-8 h-1 bg-red-600 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                  </h2>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 flex-row-reverse">
                    {movies.filter(m => m.language === 'Arabic').slice(-10).map(m => (
                      <MovieCard key={m.id} movie={m} onClick={() => handleWatchMovie(m)} />
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="text-3xl font-black mb-6 flex items-center justify-end gap-2">
                    أفلام أجنبية <span className="w-8 h-1 bg-red-600 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"></span>
                  </h2>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 flex-row-reverse">
                    {movies.filter(m => m.language === 'Foreign').slice(-10).map(m => (
                      <MovieCard key={m.id} movie={m} onClick={() => handleWatchMovie(m)} />
                    ))}
                  </div>
                </section>
              </main>
            </>
          )}

          {(view !== 'home') && (
            <main className="pt-28 px-6 md:px-12 space-y-8">
              <div className="text-right">
                <h2 className="text-4xl font-black mb-2">
                  {view === 'movies' && 'جميع الأفلام'}
                  {view === 'latest' && 'أحدث الإضافات'}
                  {view === 'arabic' && 'السينما العربية'}
                  {view === 'foreign' && 'السينما العالمية'}
                </h2>
                <p className="text-zinc-500">مكتبة Terbox السينمائية الفاخرة</p>
              </div>

              <div className="flex flex-wrap justify-end gap-3 mb-8">
                <button onClick={() => setSelectedCatFilter('All')} className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${selectedCatFilter === 'All' ? 'bg-red-600 border-red-600 text-white shadow-lg glow-red' : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20'}`}>الكل</button>
                {CATEGORIES.map(cat => (
                  <button key={cat.name} onClick={() => setSelectedCatFilter(cat.name)} className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${selectedCatFilter === cat.name ? 'bg-red-600 border-red-600 text-white shadow-lg glow-red' : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20'}`}>{cat.label}</button>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 justify-items-end">
                {filteredMovies.map(movie => (
                  <MovieCard key={movie.id} movie={movie} onClick={() => handleWatchMovie(movie)} />
                ))}
              </div>
            </main>
          )}
        </div>
      ) : (
        <div className="pt-24 px-6 max-w-6xl mx-auto">
          {isLoggedIn ? (
            <AdminDashboard 
              movies={movies}
              stats={stats}
              onAddMovie={handleAddMovie}
              onUpdateMovie={handleUpdateMovie}
              onDeleteMovie={handleDeleteMovie}
              onBack={() => setIsAdminOpen(false)} 
            />
          ) : (
            <AdminLogin onSuccess={() => setIsLoggedIn(true)} onCancel={() => setIsAdminOpen(false)} />
          )}
        </div>
      )}

      {isProfileOpen && (
        <UserProfile 
          onClose={() => setIsProfileOpen(false)} 
          onLoginSuccess={handleLoginSuccess}
          currentUser={currentUser}
        />
      )}

      {selectedMovie && (
        <MoviePlayer movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}

      <footer className="mt-20 border-t border-white/5 py-12 text-center bg-black">
        <h2 className="text-3xl font-black text-red-600 tracking-tighter mb-4">TERBOX</h2>
        <p className="text-zinc-500 text-sm">© 2026 TERBOX - Luxury Cinema Streaming. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};

export default App;
