import { useEffect, useState } from 'react';
import { FaTimes, FaPlay, FaPlus, FaStar, FaCalendar, FaClock, FaLanguage } from 'react-icons/fa';
import {
  Movie,
  MovieDetails,
  Video,
  getMovieDetails,
  getMovieVideos,
  getSimilarMovies,
  getImageUrl,
} from '../services/tmdb';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

const MovieModal = ({ movie, onClose }: MovieModalProps) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [trailer, setTrailer] = useState<Video | null>(null);
  const [similar, setSimilar] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  const mediaType = movie.media_type || (movie.title ? 'movie' : 'tv');

  useEffect(() => {
    const fetchMovieData = async () => {
      setLoading(true);
      try {
        const [detailsData, videosData, similarData] = await Promise.all([
          getMovieDetails(movie.id, mediaType),
          getMovieVideos(movie.id, mediaType),
          getSimilarMovies(movie.id, mediaType),
        ]);

        setDetails(detailsData);
        
        const trailerVideo = videosData.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );
        setTrailer(trailerVideo || videosData[0] || null);
        
        setSimilar(similarData.slice(0, 6));
      } catch (error) {
        console.error('Error fetching movie data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [movie.id, mediaType]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!details) return null;

  const title = details.title || details.name;
  const releaseYear = details.release_date
    ? new Date(details.release_date).getFullYear()
    : details.first_air_date
    ? new Date(details.first_air_date).getFullYear()
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/95 backdrop-blur-sm overflow-y-auto py-8 px-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-gradient-to-b from-gray-900 to-black rounded-2xl w-full max-w-5xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-black/80 hover:bg-red-600 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-xl"
        >
          <FaTimes className="text-2xl" />
        </button>

        {/* Seção Hero */}
        <div className="relative h-[50vh] md:h-[70vh]">
          {trailer ? (
            <div className="w-full h-full">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative w-full h-full">
              <img
                src={getImageUrl(details.backdrop_path, 'original')}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
          
          {/* Informações sobre o trailer */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="flex items-center space-x-3 mb-4">
              {details.vote_average > 0 && (
                <div className="flex items-center space-x-2 bg-yellow-500/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  <FaStar className="text-yellow-500 text-lg" />
                  <span className="text-yellow-500 font-bold text-lg">
                    {details.vote_average.toFixed(1)}
                  </span>
                </div>
              )}
              <div className="px-4 py-2 bg-red-600/80 backdrop-blur-sm rounded-full">
                <span className="text-white font-bold text-sm uppercase">
                  {details.status}
                </span>
              </div>
            </div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 drop-shadow-2xl">
              {title}
            </h2>
            
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <button className="group flex items-center space-x-3 bg-white text-black px-8 md:px-10 py-3 md:py-4 rounded-lg font-bold text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <FaPlay className="text-xl group-hover:scale-110 transition-transform" />
                <span>Assistir</span>
              </button>
              <button className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/50 hover:border-white hover:bg-white/10 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <FaPlus className="text-xl" />
              </button>
            </div>
          </div>
        </div>

        {/* Seção de Detalhes */}
        <div className="p-6 md:p-12 space-y-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600 mx-auto" />
            </div>
          ) : (
            <>
              {/* Informações principais */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl">
                  <div className="flex items-center space-x-2 text-gray-400 mb-2">
                    <FaCalendar />
                    <span className="text-sm">Ano</span>
                  </div>
                  <p className="text-xl font-bold">{releaseYear}</p>
                </div>
                
                {details.runtime && (
                  <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl">
                    <div className="flex items-center space-x-2 text-gray-400 mb-2">
                      <FaClock />
                      <span className="text-sm">Duração</span>
                    </div>
                    <p className="text-xl font-bold">
                      {Math.floor(details.runtime / 60)}h {details.runtime % 60}m
                    </p>
                  </div>
                )}
                
                {details.number_of_seasons && (
                  <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl">
                    <div className="flex items-center space-x-2 text-gray-400 mb-2">
                      <FaPlay />
                      <span className="text-sm">Temporadas</span>
                    </div>
                    <p className="text-xl font-bold">{details.number_of_seasons}</p>
                  </div>
                )}
                
                <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl">
                  <div className="flex items-center space-x-2 text-gray-400 mb-2">
                    <FaLanguage />
                    <span className="text-sm">Idioma</span>
                  </div>
                  <p className="text-xl font-bold uppercase">
                    {details.original_language}
                  </p>
                </div>
              </div>

              {/* Tagline */}
              {details.tagline && (
                <div className="border-l-4 border-red-600 pl-6">
                  <p className="text-xl md:text-2xl text-gray-300 italic font-light">
                    "{details.tagline}"
                  </p>
                </div>
              )}

              {/* Sinopse */}
              <div className="space-y-3">
                <h3 className="text-2xl font-bold">Sinopse</h3>
                <p className="text-base md:text-lg leading-relaxed text-gray-300">
                  {details.overview}
                </p>
              </div>

              {/* Gêneros */}
              <div className="space-y-3">
                <h3 className="text-2xl font-bold">Gêneros</h3>
                <div className="flex flex-wrap gap-3">
                  {details.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-800 rounded-full text-sm font-semibold shadow-lg"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Filmes similares */}
              {similar.length > 0 && (
                <div className="space-y-4 pt-8 border-t border-gray-800">
                  <h3 className="text-2xl font-bold">Títulos Semelhantes</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {similar.map((similarMovie) => (
                      <div
                        key={similarMovie.id}
                        className="cursor-pointer group/similar relative overflow-hidden rounded-lg"
                      >
                        <img
                          src={getImageUrl(similarMovie.backdrop_path, 'w500')}
                          alt={similarMovie.title || similarMovie.name}
                          className="w-full rounded-lg transition-transform duration-300 group-hover/similar:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover/similar:opacity-100 transition-opacity">
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <h4 className="font-bold text-sm line-clamp-2">
                              {similarMovie.title || similarMovie.name}
                            </h4>
                            {similarMovie.vote_average > 0 && (
                              <div className="flex items-center space-x-1 mt-2">
                                <FaStar className="text-yellow-500 text-xs" />
                                <span className="text-xs">
                                  {similarMovie.vote_average.toFixed(1)}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
