import { useEffect, useState, useRef } from 'react';
import { FaChevronLeft, FaChevronRight, FaStar, FaPlay } from 'react-icons/fa';
import { Movie, getImageUrl } from '../services/tmdb';

interface MovieRowProps {
  title: string;
  fetchMovies: () => Promise<Movie[]>;
  isLarge?: boolean;
  onMovieClick: (movie: Movie) => void;
}

const MovieRow = ({ title, fetchMovies, isLarge = false, onMovieClick }: MovieRowProps) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await fetchMovies();
        setMovies(data);
      } catch (error) {
        console.error(`Error fetching ${title}:`, error);
      }
    };

    loadMovies();
  }, [fetchMovies, title]);

  const checkScrollPosition = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollPosition();
    const currentRef = rowRef.current;
    
    if (currentRef) {
      currentRef.addEventListener('scroll', checkScrollPosition);
      return () => currentRef.removeEventListener('scroll', checkScrollPosition);
    }
  }, [movies]);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth * 0.8;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (movies.length === 0) return null;

  return (
    <div className="px-4 md:px-8 lg:px-12 space-y-3 md:space-y-4 mb-8">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg">
        {title}
      </h2>
      
      <div className="relative group">
        {/* Seta Esquerda */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 w-12 md:w-16 bg-gradient-to-r from-black/90 to-transparent hover:from-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <FaChevronLeft className="text-3xl md:text-5xl drop-shadow-2xl" />
          </button>
        )}

        {/* Container de filmes */}
        <div
          ref={rowRef}
          className="flex space-x-2 md:space-x-3 lg:space-x-4 overflow-x-scroll scrollbar-hide scroll-smooth pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              onClick={() => onMovieClick(movie)}
              className={`flex-shrink-0 cursor-pointer group/item relative ${
                isLarge ? 'w-44 md:w-56 lg:w-64' : 'w-36 md:w-48 lg:w-56'
              }`}
            >
              {/* Card do filme */}
              <div className="relative overflow-hidden rounded-lg shadow-2xl transform transition-all duration-300 group-hover/item:scale-110 group-hover/item:z-10">
                <img
                  src={getImageUrl(
                    isLarge ? movie.poster_path : movie.backdrop_path,
                    isLarge ? 'w500' : 'w500'
                  )}
                  alt={movie.title || movie.name}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                
                {/* Overlay com informações */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 space-y-2">
                    {/* Título */}
                    <h3 className="text-sm md:text-base font-bold line-clamp-2">
                      {movie.title || movie.name}
                    </h3>
                    
                    {/* Rating e Play */}
                    <div className="flex items-center justify-between">
                      {movie.vote_average > 0 && (
                        <div className="flex items-center space-x-1">
                          <FaStar className="text-yellow-500 text-xs md:text-sm" />
                          <span className="text-xs md:text-sm font-semibold">
                            {movie.vote_average.toFixed(1)}
                          </span>
                        </div>
                      )}
                      <button className="p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition-all">
                        <FaPlay className="text-white text-xs md:text-sm" />
                      </button>
                    </div>
                    
                    {/* Ano */}
                    {(movie.release_date || movie.first_air_date) && (
                      <p className="text-xs text-gray-300">
                        {new Date(movie.release_date || movie.first_air_date || '').getFullYear()}
                      </p>
                    )}
                  </div>
                </div>

                {/* Badge de nota (sempre visível em cards grandes) */}
                {isLarge && movie.vote_average > 0 && (
                  <div className="absolute top-2 right-2 flex items-center space-x-1 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-full">
                    <FaStar className="text-yellow-500 text-xs" />
                    <span className="text-xs font-bold">
                      {movie.vote_average.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>

              {/* Título abaixo (para cards grandes) */}
              {isLarge && (
                <div className="mt-2 px-1">
                  <h3 className="text-sm md:text-base font-semibold line-clamp-2">
                    {movie.title || movie.name}
                  </h3>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Seta Direita */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-20 w-12 md:w-16 bg-gradient-to-l from-black/90 to-transparent hover:from-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <FaChevronRight className="text-3xl md:text-5xl drop-shadow-2xl" />
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieRow;
