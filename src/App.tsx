import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import MovieModal from './components/MovieModal';
import SearchResults from './components/SearchResults';
import Footer from './components/Footer';
import {
  Movie,
  getActionMovies,
  getSuperheroMovies,
  getMarvelMovies,
  getDCMovies,
  getTrendingMovies,
  getTopRatedAction,
  getThrillerMovies,
  getAdventureMovies,
  searchMovies,
} from './services/tmdb';

function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      setSearchQuery('');
      return;
    }

    setSearchQuery(query);
    setIsSearching(true);
    
    try {
      const results = await searchMovies(query);
      setSearchResults(results.filter((m: Movie) => m.poster_path || m.backdrop_path));
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    }
  };

  const handleCloseSearch = () => {
    setIsSearching(false);
    setSearchResults([]);
    setSearchQuery('');
  };

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      <Header onSearch={handleSearch} />

      {isSearching ? (
        <SearchResults
          results={searchResults}
          query={searchQuery}
          onMovieClick={setSelectedMovie}
          onClose={handleCloseSearch}
        />
      ) : (
        <>
          <Hero onMovieSelect={setSelectedMovie} />

          <div className="relative z-20 -mt-32 md:-mt-56 space-y-8 md:space-y-12 pb-16">
            <MovieRow
              title="🦸 Filmes de Super-Heróis"
              fetchMovies={getSuperheroMovies}
              isLarge
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="⚡ Marvel Cinematic Universe"
              fetchMovies={getMarvelMovies}
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="🦇 DC Universe"
              fetchMovies={getDCMovies}
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="💥 Top Filmes de Ação"
              fetchMovies={getTopRatedAction}
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="🔥 Em Alta Agora"
              fetchMovies={getTrendingMovies}
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="🎬 Ação e Aventura"
              fetchMovies={getActionMovies}
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="🌟 Aventura Épica"
              fetchMovies={getAdventureMovies}
              onMovieClick={setSelectedMovie}
            />
            <MovieRow
              title="🎯 Thriller de Ação"
              fetchMovies={getThrillerMovies}
              onMovieClick={setSelectedMovie}
            />
          </div>

          <Footer />
        </>
      )}

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

export default App;
