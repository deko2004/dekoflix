import axios from 'axios';
import TMDB_CONFIG from '../constants/tmdbConfig';
import { ENDPOINTS, MEDIA_TYPES, TIME_WINDOWS, DEFAULT_PARAMS } from '../constants/tmdbConfig';

// Create axios instance with default configuration
const tmdbClient = axios.create({
  baseURL: TMDB_CONFIG.BASE_URL,
  headers: {
    'Authorization': `Bearer ${TMDB_CONFIG.ACCESS_TOKEN}`,
    'Content-Type': 'application/json;charset=utf-8'
  },
  params: DEFAULT_PARAMS
});

// Request interceptor to ensure API key is available
tmdbClient.interceptors.request.use(
  (config) => {
    if (!TMDB_CONFIG.API_KEY && !TMDB_CONFIG.ACCESS_TOKEN) {
      throw new Error('TMDB API credentials not found. Please check your environment variables.');
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
tmdbClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('TMDB API Error:', error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Helper function to build full image URL
export const getImageUrl = (path, size = 'medium', type = 'poster') => {
  if (!path) return null;
  
  const sizes = {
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
  
  const imageSize = sizes[type]?.[size] || sizes.poster.medium;
  return `${TMDB_CONFIG.IMAGE_BASE_URL}/${imageSize}${path}`;
};

// Movies API
export const moviesApi = {
  // Get popular movies
  getPopular: (page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}${ENDPOINTS.POPULAR}`, {
      params: { page }
    });
  },

  // Get top rated movies
  getTopRated: (page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}${ENDPOINTS.TOP_RATED}`, {
      params: { page }
    });
  },

  // Get now playing movies
  getNowPlaying: (page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}${ENDPOINTS.NOW_PLAYING}`, {
      params: { page }
    });
  },

  // Get upcoming movies
  getUpcoming: (page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}${ENDPOINTS.UPCOMING}`, {
      params: { page }
    });
  },

  // Get movie details
  getDetails: (movieId, appendToResponse = 'credits,videos,similar,reviews') => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}/${movieId}`, {
      params: { append_to_response: appendToResponse }
    });
  },

  // Get movie credits
  getCredits: (movieId) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}/${movieId}/credits`);
  },

  // Get movie videos
  getVideos: (movieId) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}/${movieId}/videos`);
  },

  // Get similar movies
  getSimilar: (movieId, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}/${movieId}/similar`, {
      params: { page }
    });
  },

  // Get movie reviews
  getReviews: (movieId, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.MOVIE}/${movieId}/reviews`, {
      params: { page }
    });
  }
};

// TV Shows API
export const tvApi = {
  // Get popular TV shows
  getPopular: (page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.TV}${ENDPOINTS.POPULAR}`, {
      params: { page }
    });
  },

  // Get top rated TV shows
  getTopRated: (page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.TV}${ENDPOINTS.TOP_RATED}`, {
      params: { page }
    });
  },

  // Get TV show details
  getDetails: (tvId, appendToResponse = 'credits,videos,similar,reviews') => {
    return tmdbClient.get(`${ENDPOINTS.TV}/${tvId}`, {
      params: { append_to_response: appendToResponse }
    });
  },

  // Get TV show credits
  getCredits: (tvId) => {
    return tmdbClient.get(`${ENDPOINTS.TV}/${tvId}/credits`);
  },

  // Get similar TV shows
  getSimilar: (tvId, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.TV}/${tvId}/similar`, {
      params: { page }
    });
  }
};

// Trending API
export const trendingApi = {
  // Get trending content
  getTrending: (mediaType = MEDIA_TYPES.ALL, timeWindow = TIME_WINDOWS.WEEK, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.TRENDING}/${mediaType}/${timeWindow}`, {
      params: { page }
    });
  },

  // Get trending movies
  getTrendingMovies: (timeWindow = TIME_WINDOWS.WEEK, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.TRENDING}/${MEDIA_TYPES.MOVIE}/${timeWindow}`, {
      params: { page }
    });
  },

  // Get trending TV shows
  getTrendingTV: (timeWindow = TIME_WINDOWS.WEEK, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.TRENDING}/${MEDIA_TYPES.TV}/${timeWindow}`, {
      params: { page }
    });
  }
};

// Search API
export const searchApi = {
  // Multi search (movies, TV shows, people)
  multiSearch: (query, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.SEARCH}/multi`, {
      params: { query, page }
    });
  },

  // Search movies
  searchMovies: (query, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.SEARCH}${ENDPOINTS.MOVIE}`, {
      params: { query, page }
    });
  },

  // Search TV shows
  searchTV: (query, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.SEARCH}${ENDPOINTS.TV}`, {
      params: { query, page }
    });
  },

  // Search people
  searchPeople: (query, page = 1) => {
    return tmdbClient.get(`${ENDPOINTS.SEARCH}${ENDPOINTS.PERSON}`, {
      params: { query, page }
    });
  }
};

// Discover API
export const discoverApi = {
  // Discover movies with filters
  discoverMovies: (filters = {}) => {
    return tmdbClient.get(`${ENDPOINTS.DISCOVER}${ENDPOINTS.MOVIE}`, {
      params: { ...filters }
    });
  },

  // Discover TV shows with filters
  discoverTV: (filters = {}) => {
    return tmdbClient.get(`${ENDPOINTS.DISCOVER}${ENDPOINTS.TV}`, {
      params: { ...filters }
    });
  }
};

// Genres API
export const genresApi = {
  // Get movie genres
  getMovieGenres: () => {
    return tmdbClient.get(`${ENDPOINTS.GENRE}${ENDPOINTS.MOVIE}/list`);
  },

  // Get TV genres
  getTVGenres: () => {
    return tmdbClient.get(`${ENDPOINTS.GENRE}${ENDPOINTS.TV}/list`);
  }
};

// Export the main API object
const tmdbApi = {
  movies: moviesApi,
  tv: tvApi,
  trending: trendingApi,
  search: searchApi,
  discover: discoverApi,
  genres: genresApi,
  getImageUrl
};

export default tmdbApi;