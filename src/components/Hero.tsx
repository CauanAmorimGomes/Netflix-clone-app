import { useEffect, useState } from 'react';
import { FaPlay, FaInfoCircle, FaStar } from 'react-icons/fa';
import { Movie, getSuperheroMovies, getImageUrl } from '../services/tmdb';

interface HeroProps {
  onMovieSelect: (movie: Movie) => void;
}

const Hero = ({ onMovieSelect }: HeroProps) => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHeroMovie = async () => {
      try {
        const movies = await getSuperheroMovies();
        const randomMovie = movies[Math.floor(Math.random() * Math.min(5, movies.length))];
        setMovie(randomMovie);
      } catch (error) {
        console.error('Error fetching hero movie:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeroMovie();
  }, []);

  if (isLoading || !movie) {
    return (
      <div className="relative h-screen bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex space-x-2">
            <div className="w-4 h-4 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-4 h-4 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-4 h-4 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const truncate = (str: string, n: number) => {
    return str?.length > n ? str.substring(0, n - 1) + '...' : str;
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image com overlay gradiente */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-subtle-zoom"
          style={{
            backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`,
          }}
        />
        {/* Overlays para melhor legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
      </div>

      {/* Conteúdo */}
      <div className="relative h-full flex items-center px-4 md:px-12 lg:px-16 pt-20">
        <div className="max-w-3xl space-y-6 md:space-y-8 animate-fadeIn">
          {/* Badge de destaque */}
          <div className="flex items-center space-x-3">
            <div className="px-4 py-1.5 bg-red-600 text-white text-xs md:text-sm font-bold rounded-full uppercase tracking-wider">
              Em Destaque
            </div>
            {movie.vote_average > 0 && (
              <div className="flex items-center space-x-1 bg-yellow-500/20 px-3 py-1.5 rounded-full">
                <FaStar className="text-yellow-500 text-sm" />
                <span className="text-yellow-500 font-bold text-sm md:text-base">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
            )}
          </div>

          {/* Título */}
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black leading-tight drop-shadow-2xl">
            {movie.title || movie.name}
          </h1>
          
          {/* Descrição */}
          <p className="text-base md:text-xl lg:text-2xl text-gray-200 leading-relaxed max-w-2xl drop-shadow-lg">
            {truncate(movie.overview, 180)}
          </p>

          {/* Informações adicionais */}
          <div className="flex flex-wrap items-center gap-3 text-sm md:text-base text-gray-300">
            {movie.release_date && (
              <span className="font-semibold">
                {new Date(movie.release_date).getFullYear()}
              </span>
            )}
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span className="px-3 py-1 border border-gray-400 rounded text-xs">HD</span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span className="font-semibold text-green-500">Super-Herói</span>
          </div>

          {/* Botões de ação */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button className="group relative flex items-center justify-center space-x-3 bg-white text-black px-8 md:px-12 py-4 md:py-5 rounded-lg font-bold text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              <FaPlay className="text-xl group-hover:scale-110 transition-transform" />
              <span>Assistir Agora</span>
            </button>
            <button
              onClick={() => onMovieSelect(movie)}
              className="group flex items-center justify-center space-x-3 bg-gray-600/80 backdrop-blur-sm text-white px-8 md:px-12 py-4 md:py-5 rounded-lg font-bold text-base md:text-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105 shadow-xl border border-gray-500"
            >
              <FaInfoCircle className="text-xl group-hover:scale-110 transition-transform" />
              <span>Mais Informações</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom fade mais suave */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </div>
  );
};

export default Hero;
