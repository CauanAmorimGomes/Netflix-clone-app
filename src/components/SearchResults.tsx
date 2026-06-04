import { FaStar, FaPlay, FaTimes } from 'react-icons/fa';
import { Movie, getImageUrl } from '../services/tmdb';

interface SearchResultsProps {
  results: Movie[];
  query: string;
  onMovieClick: (movie: Movie) => void;
  onClose: () => void;
}

const SearchResults = ({ results, query, onMovieClick, onClose }: SearchResultsProps) => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-24 px-4 md:px-8 lg:px-12 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Resultados para <span className="text-red-600">"{query}"</span>
            </h2>
            <p className="text-gray-400 text-lg">
              {results.length} {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-800 hover:bg-red-600 rounded-lg transition-all duration-300 font-semibold"
          >
            <FaTimes />
            <span>Fechar Busca</span>
          </button>
        </div>

        {/* Resultados */}
        {results.length === 0 ? (
          <div className="text-center py-24">
            <div className="mb-6">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-3">
                Nenhum resultado encontrado
              </h3>
              <p className="text-gray-400 text-lg">
                Tente buscar por outro termo ou explore nosso catálogo
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {results.map((movie) => (
              <div
                key={movie.id}
                onClick={() => onMovieClick(movie)}
                className="cursor-pointer group"
              >
                <div className="relative overflow-hidden rounded-lg shadow-xl transform transition-all duration-300 group-hover:scale-110 group-hover:z-10">
                  <img
                    src={getImageUrl(
                      movie.poster_path || movie.backdrop_path,
                      'w500'
                    )}
                    alt={movie.title || movie.name}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex flex-col justify-end p-3 md:p-4">
                      <h3 className="text-sm md:text-base font-bold line-clamp-2 mb-2">
                        {movie.title || movie.name}
                      </h3>
                      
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
                          <FaPlay className="text-white text-xs" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Badge de nota */}
                  {movie.vote_average > 0 && (
                    <div className="absolute top-2 right-2 flex items-center space-x-1 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-full">
                      <FaStar className="text-yellow-500 text-xs" />
                      <span className="text-xs font-bold">
                        {movie.vote_average.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Título e ano abaixo */}
                <div className="mt-2 px-1">
                  <h3 className="text-sm font-semibold line-clamp-2 mb-1">
                    {movie.title || movie.name}
                  </h3>
                  {(movie.release_date || movie.first_air_date) && (
                    <p className="text-xs text-gray-400">
                      {new Date(movie.release_date || movie.first_air_date || '').getFullYear()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
