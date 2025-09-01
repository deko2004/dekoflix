// TMDB API Configuration
export const TMDB_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  API_KEY: import.meta.env.VITE_TMDB_API_KEY,
  ACCESS_TOKEN: import.meta.env.VITE_TMDB_ACCESS_TOKEN,
};

// Image sizes
export const IMAGE_SIZES = {
  backdrop: {
    small: 'w780',
    medium: 'w1280',
    large: 'original'
  },
  poster: {
    small: 'w342',
    medium: 'w500',
    large: 'w780'
  },
  profile: {
    small: 'w185',
    medium: 'w500',
    large: 'original'
  }
};

// API Endpoints
export const ENDPOINTS = {
  TRENDING: '/trending',
  POPULAR: '/popular',
  TOP_RATED: '/top_rated',
  NOW_PLAYING: '/now_playing',
  UPCOMING: '/upcoming',
  SEARCH: '/search',
  MOVIE: '/movie',
  TV: '/tv',
  PERSON: '/person',
  DISCOVER: '/discover',
  GENRE: '/genre'
};

// Media types
export const MEDIA_TYPES = {
  MOVIE: 'movie',
  TV: 'tv',
  PERSON: 'person',
  ALL: 'all'
};

// Time windows for trending
export const TIME_WINDOWS = {
  DAY: 'day',
  WEEK: 'week'
};

// Default query parameters
export const DEFAULT_PARAMS = {
  language: 'en-US',
  region: 'US',
  include_adult: false
};

export default TMDB_CONFIG;