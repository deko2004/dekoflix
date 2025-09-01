// API Helper functions for data transformation and error handling

// Transform TMDB movie data to application format
export const transformMovieData = (tmdbMovie) => {
  return {
    id: tmdbMovie.id,
    title: tmdbMovie.title || tmdbMovie.name,
    poster: tmdbMovie.poster_path,
    backdrop: tmdbMovie.backdrop_path,
    rating: tmdbMovie.vote_average?.toFixed(1) || 'N/A',
    year: tmdbMovie.release_date ? new Date(tmdbMovie.release_date).getFullYear() : tmdbMovie.first_air_date ? new Date(tmdbMovie.first_air_date).getFullYear() : 'TBA',
    overview: tmdbMovie.overview,
    genres: tmdbMovie.genres || tmdbMovie.genre_ids || [],
    adult: tmdbMovie.adult || false,
    mediaType: tmdbMovie.media_type || (tmdbMovie.title ? 'movie' : 'tv'),
    popularity: tmdbMovie.popularity || 0
  };
};

// Transform TMDB TV show data to application format
export const transformTVData = (tmdbShow) => {
  return {
    id: tmdbShow.id,
    title: tmdbShow.name || tmdbShow.title,
    poster: tmdbShow.poster_path,
    backdrop: tmdbShow.backdrop_path,
    rating: tmdbShow.vote_average?.toFixed(1) || 'N/A',
    year: tmdbShow.first_air_date ? new Date(tmdbShow.first_air_date).getFullYear() : 'TBA',
    overview: tmdbShow.overview,
    genres: tmdbShow.genres || tmdbShow.genre_ids || [],
    mediaType: 'tv',
    popularity: tmdbShow.popularity || 0
  };
};

// Transform TMDB search results
export const transformSearchResults = (results) => {
  return results?.map(item => {
    const isMovie = item.media_type === 'movie' || item.title;
    return isMovie ? transformMovieData(item) : transformTVData(item);
  }) || [];
};

// Generate match percentage based on popularity and rating
export const calculateMatchPercentage = (item) => {
  const rating = parseFloat(item.vote_average || 0);
  const popularity = item.popularity || 0;
  
  // Normalize rating (0-10 to 0-50)
  const ratingScore = (rating / 10) * 50;
  
  // Normalize popularity (logarithmic scale, capped at 50)
  const popularityScore = Math.min(Math.log10(popularity + 1) * 10, 50);
  
  // Calculate final percentage
  const percentage = Math.round(ratingScore + popularityScore);
  
  return Math.min(Math.max(percentage, 60), 99); // Ensure range 60-99
};

// Add match percentage to transformed data
export const addMatchPercentage = (transformedData) => {
  return transformedData.map(item => ({
    ...item,
    matchPercentage: calculateMatchPercentage(item)
  }));
};

// Handle API errors
export const handleApiError = (error) => {
  console.error('API Error:', error);
  
  if (error?.response?.status === 401) {
    return {
      message: 'Authentication failed. Please check your TMDB API credentials.',
      type: 'auth_error'
    };
  }
  
  if (error?.response?.status === 429) {
    return {
      message: 'Too many requests. Please try again later.',
      type: 'rate_limit'
    };
  }
  
  if (error?.response?.status === 404) {
    return {
      message: 'Content not found.',
      type: 'not_found'
    };
  }
  
  if (error?.code === 'NETWORK_ERROR' || !error?.response) {
    return {
      message: 'Network error. Please check your internet connection.',
      type: 'network_error'
    };
  }
  
  return {
    message: error?.response?.data?.status_message || 'An unexpected error occurred.',
    type: 'general_error'
  };
};

// Retry function for failed API calls
export const retryApiCall = async (apiCall, maxRetries = 3, delay = 1000) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await apiCall();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      
      // Don't retry certain error types
      if (error?.response?.status === 401 || error?.response?.status === 404) {
        throw error;
      }
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }
};

// Format runtime to human readable format
export const formatRuntime = (minutes) => {
  if (!minutes) return 'N/A';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins}m`;
  }
  
  return `${hours}h ${mins}m`;
};

// Format release date
export const formatReleaseDate = (dateString) => {
  if (!dateString) return 'TBA';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (error) {
    return 'TBA';
  }
};

// Get content rating/certification
export const getContentRating = (voteAverage) => {
  if (!voteAverage) return 'NR';
  
  if (voteAverage >= 8.5) return 'Excellent';
  if (voteAverage >= 7.0) return 'Good';
  if (voteAverage >= 5.5) return 'Average';
  return 'Poor';
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};