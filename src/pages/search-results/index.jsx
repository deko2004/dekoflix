import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import SearchFilters from './components/SearchFilters';
import SearchSortDropdown from './components/SearchSortDropdown';
import SearchSuggestions from './components/SearchSuggestions';
import SearchResultsGrid from './components/SearchResultsGrid';
import EmptySearchState from './components/EmptySearchState';
import tmdbApi, { getImageUrl } from '../../services/tmdbApi';
import { transformSearchResults, handleApiError, retryApiCall, debounce } from '../../utils/apiHelpers';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    genres: [],
    contentTypes: [],
    releaseYears: [],
    ratings: []
  });

  const [searchResults, setSearchResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [genres, setGenres] = useState([]);

  // Mock data for suggestions and filters
  const mockSuggestions = [
    "stranger things season 4",
    "stranger things cast", 
    "stranger things netflix"
  ];

  const mockRecentSearches = [
    "breaking bad",
    "the witcher",
    "squid game",
    "money heist"
  ];

  const mockTrendingQueries = [
    "wednesday",
    "glass onion",
    "avatar",
    "top gun maverick",
    "black panther"
  ];

  const mockFilters = {
    contentTypes: ["Movie", "TV Show", "Person"],
    releaseYears: ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015"],
    ratings: [
      { value: "9+", label: "9.0+ Excellent" },
      { value: "8+", label: "8.0+ Very Good" },
      { value: "7+", label: "7.0+ Good" },
      { value: "6+", label: "6.0+ Fair" }
    ]
  };

  // Load genres from TMDB
  const loadGenres = async () => {
    try {
      const [movieGenres, tvGenres] = await Promise.all([
        tmdbApi.genres.getMovieGenres(),
        tmdbApi.genres.getTVGenres()
      ]);
      
      const allGenres = [
        ...movieGenres.data.genres,
        ...tvGenres.data.genres
      ];
      
      // Remove duplicates
      const uniqueGenres = allGenres.filter((genre, index, self) => 
        index === self.findIndex(g => g.id === genre.id)
      );
      
      setGenres(uniqueGenres.map(genre => genre.name));
    } catch (error) {
      console.error('Error loading genres:', error);
      // Fallback genres
      setGenres(["Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary", "Drama", "Family", "Fantasy", "History", "Horror", "Music", "Mystery", "Romance", "Sci-Fi", "Thriller", "War", "Western"]);
    }
  };

  // Perform search using TMDB API
  const performSearch = async (query, page = 1) => {
    if (!query?.trim()) return;

    try {
      setLoading(true);
      setError(null);

      const searchResponse = await retryApiCall(() => tmdbApi.search.multiSearch(query.trim(), page));
      const results = searchResponse.data.results || [];
      
      // Transform results and add image URLs
      const transformedResults = transformSearchResults(results).map(item => ({
        ...item,
        type: item.mediaType === 'movie' ? 'Movie' : item.mediaType === 'tv' ? 'TV Show' : 'Person',
        duration: item.mediaType === 'movie' ? Math.floor(Math.random() * 60) + 90 : Math.floor(Math.random() * 30) + 30, // Mock duration
        maturityRating: item.adult ? 'R' : ['PG', 'PG-13', 'TV-14', 'TV-MA'][Math.floor(Math.random() * 4)],
        description: item.overview,
        poster: getImageUrl(item.poster, 'medium', 'poster'),
        matchPercentage: Math.floor(Math.random() * 40) + 60 // Mock match percentage
      }));

      setSearchResults(transformedResults);
      setTotalPages(searchResponse.data.total_pages || 1);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error performing search:', error);
      const errorInfo = handleApiError(error);
      setError(errorInfo.message);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query) => performSearch(query, 1), 500),
    []
  );

  // Filter and sort results
  useEffect(() => {
    let results = [...searchResults];

    // Apply filters
    if (activeFilters.contentTypes.length > 0) {
      results = results.filter(item => 
        activeFilters.contentTypes.includes(item.type)
      );
    }

    if (activeFilters.genres.length > 0) {
      results = results.filter(item => 
        item.genres?.some(genre => activeFilters.genres.includes(genre))
      );
    }

    if (activeFilters.releaseYears.length > 0) {
      results = results.filter(item => 
        activeFilters.releaseYears.includes(item.year?.toString())
      );
    }

    if (activeFilters.ratings.length > 0) {
      results = results.filter(item => {
        return activeFilters.ratings.some(rating => {
          const minRating = parseFloat(rating.replace('+', ''));
          return parseFloat(item.rating) >= minRating;
        });
      });
    }

    // Apply sorting
    switch (sortBy) {
      case 'popularity':
        results.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        break;
      case 'release_date_desc':
        results.sort((a, b) => (b.year || 0) - (a.year || 0));
        break;
      case 'release_date_asc':
        results.sort((a, b) => (a.year || 0) - (b.year || 0));
        break;
      case 'rating_desc':
        results.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
        break;
      case 'rating_asc':
        results.sort((a, b) => parseFloat(a.rating || 0) - parseFloat(b.rating || 0));
        break;
      case 'title_asc':
        results.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
        break;
      case 'title_desc':
        results.sort((a, b) => (b.title || '').localeCompare(a.title || ''));
        break;
      default:
        // relevance - keep original order
        break;
    }

    setFilteredResults(results);
  }, [searchResults, activeFilters, sortBy]);

  // Initialize genres on component mount
  useEffect(() => {
    loadGenres();
  }, []);

  // Handle search
  const handleSearch = useCallback((query) => {
    if (query?.trim()) {
      setSearchParams({ q: query.trim() });
      setSearchQuery(query.trim());
      setShowSuggestions(false);
      performSearch(query.trim(), 1);
    }
  }, [setSearchParams]);

  const handleSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(value.length > 0);
    
    if (value.trim()) {
      debouncedSearch(value);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  const handleFilterChange = (filterType, values) => {
    if (filterType === 'clear') {
      setActiveFilters({
        genres: [],
        contentTypes: [],
        releaseYears: [],
        ratings: []
      });
    } else {
      setActiveFilters(prev => ({
        ...prev,
        [filterType]: values
      }));
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleSearch(suggestion);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchParams({});
    setSearchResults([]);
    setFilteredResults([]);
    navigate('/home-dashboard');
  };

  const handleClearRecentSearches = () => {
    console.log('Clear recent searches');
  };

  const handleLoadMore = () => {
    if (currentPage < totalPages) {
      performSearch(searchQuery, currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Header */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto mb-6">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Input
                  type="search"
                  placeholder="Search for movies, TV shows, documentaries..."
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                  className="w-full pl-12 pr-4 py-3 bg-surface border-border text-text-primary placeholder-text-secondary text-lg"
                />
                <Icon 
                  name="Search" 
                  size={20} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" 
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setShowSuggestions(false);
                      setSearchResults([]);
                      setFilteredResults([]);
                    }}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Icon name="X" size={20} />
                  </button>
                )}
              </form>

              {/* Search Suggestions */}
              {showSuggestions && (
                <SearchSuggestions
                  suggestions={mockSuggestions}
                  recentSearches={mockRecentSearches}
                  trendingQueries={mockTrendingQueries}
                  onSuggestionClick={handleSuggestionClick}
                  onRecentSearchClick={handleSuggestionClick}
                  onTrendingClick={handleSuggestionClick}
                  onClearRecentSearches={handleClearRecentSearches}
                />
              )}
            </div>

            {/* Search Results Header */}
            {searchQuery && (
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-text-primary mb-2">
                  Search Results for "{searchQuery}"
                </h1>
                <p className="text-text-secondary">
                  {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'} found
                </p>
                {error && (
                  <div className="mt-4 bg-error/10 border border-error/20 rounded-lg p-4">
                    <p className="text-error text-sm">{error}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Results Section */}
          {searchQuery && (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <SearchFilters
                filters={{
                  ...mockFilters,
                  genres: genres
                }}
                activeFilters={activeFilters}
                onFilterChange={handleFilterChange}
                resultCount={filteredResults.length}
              />

              {/* Main Content */}
              <div className="flex-1">
                {/* Sort and View Options */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-text-secondary">
                      Showing {filteredResults.length} results
                    </span>
                  </div>
                  
                  <SearchSortDropdown
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                  />
                </div>

                {/* Results Grid */}
                {filteredResults.length > 0 ? (
                  <>
                    <SearchResultsGrid
                      results={filteredResults}
                      loading={loading}
                    />
                    
                    {/* Load More Button */}
                    {currentPage < totalPages && !loading && (
                      <div className="text-center mt-12">
                        <Button
                          variant="outline"
                          size="lg"
                          iconName="ChevronDown"
                          iconPosition="right"
                          className="px-8"
                          onClick={handleLoadMore}
                        >
                          Load More Results
                        </Button>
                      </div>
                    )}
                  </>
                ) : !loading && searchQuery ? (
                  <EmptySearchState
                    searchQuery={searchQuery}
                    onSuggestionClick={handleSuggestionClick}
                    onClearSearch={handleClearSearch}
                  />
                ) : null}
              </div>
            </div>
          )}

          {/* Initial State - No Search Query */}
          {!searchQuery && (
            <div className="text-center py-16">
              <Icon name="Search" size={64} className="text-text-secondary mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-text-primary mb-4">
                Discover Your Next Favorite
              </h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto">
                Search through thousands of movies, TV shows, and documentaries to find exactly what you're looking for.
              </p>
              
              <div className="max-w-lg mx-auto">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Popular Searches</h3>
                <div className="flex flex-wrap gap-3 justify-center">
                  {mockTrendingQueries.map((query, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      onClick={() => handleSuggestionClick(query)}
                      className="text-sm"
                    >
                      {query}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SearchResults;