import axios from 'axios';

const API_KEY = '8c8e1a50685a47d2cb775d4c4e87e12f';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export interface Movie {
  id: number;
  title: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  genre_ids: number[];
  media_type?: string;
}

export interface MovieDetails extends Movie {
  genres: { id: number; name: string }[];
  runtime?: number;
  number_of_seasons?: number;
  tagline: string;
  status: string;
  original_language: string;
  production_companies: { id: number; name: string; logo_path: string | null }[];
  budget?: number;
  revenue?: number;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'pt-BR',
  },
});

export const getImageUrl = (path: string | null, size: string = 'original') => {
  if (!path) return '/placeholder.jpg';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Filmes de Super-Heróis (Marvel, DC, etc)
export const getSuperheroMovies = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_keywords: '9715|180547|9717', // superhero, marvel, dc comics
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// Marvel Movies
export const getMarvelMovies = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_keywords: '180547', // marvel cinematic universe
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// DC Movies
export const getDCMovies = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_keywords: '9717', // dc comics
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// Trending Movies
export const getTrendingMovies = async () => {
  const response = await tmdbApi.get('/trending/movie/week');
  return response.data.results;
};

// Top Rated Action Movies
export const getTopRatedAction = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_genres: 28, // Action
      sort_by: 'vote_average.desc',
      'vote_count.gte': 1000,
    },
  });
  return response.data.results;
};

// Action Movies
export const getActionMovies = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_genres: 28, // Action genre ID
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// Thriller Movies
export const getThrillerMovies = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_genres: '28,53', // Action + Thriller
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// Adventure Movies
export const getAdventureMovies = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_genres: '12,28', // Adventure + Action
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// Sci-Fi Action
export const getSciFiAction = async () => {
  const response = await tmdbApi.get('/discover/movie', {
    params: {
      with_genres: '28,878', // Action + Sci-Fi
      sort_by: 'popularity.desc',
    },
  });
  return response.data.results;
};

// Search
export const searchMovies = async (query: string) => {
  const response = await tmdbApi.get('/search/multi', {
    params: {
      query,
    },
  });
  return response.data.results;
};

// Movie Details
export const getMovieDetails = async (id: number, mediaType: string = 'movie'): Promise<MovieDetails> => {
  const response = await tmdbApi.get(`/${mediaType}/${id}`);
  return response.data;
};

// Movie Videos
export const getMovieVideos = async (id: number, mediaType: string = 'movie'): Promise<Video[]> => {
  const response = await tmdbApi.get(`/${mediaType}/${id}/videos`);
  return response.data.results;
};

// Similar Movies
export const getSimilarMovies = async (id: number, mediaType: string = 'movie') => {
  const response = await tmdbApi.get(`/${mediaType}/${id}/similar`);
  return response.data.results;
};
