
export type CategoryType = 
  | 'Action' 
  | 'Thriller' 
  | 'Horror' 
  | 'Comedy' 
  | 'Romance' 
  | 'Sci-Fi' 
  | 'Fantasy' 
  | 'Crime' 
  | 'Drama'
  | 'Anime';

export type LanguageType = 'Arabic' | 'Foreign';

export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  videoUrl: string;
  trailerUrl?: string;
  rating: number;
  category: CategoryType;
  language: LanguageType;
  year: number;
  servers: string[];
}

export interface FirebaseConfig {
  apiKey: string;
  projectId: string;
  appId: string;
  databaseURL: string;
  storageBucket: string;
}
