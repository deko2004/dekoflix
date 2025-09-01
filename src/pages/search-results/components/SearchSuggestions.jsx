import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchSuggestions = ({ 
  suggestions, 
  recentSearches, 
  trendingQueries, 
  onSuggestionClick, 
  onRecentSearchClick,
  onTrendingClick,
  onClearRecentSearches 
}) => {
  return (
    <div className="absolute top-full left-0 right-0 bg-surface border border-border rounded-lg shadow-elevation-lg z-50 mt-1 max-h-96 overflow-y-auto">
      {/* Search Suggestions */}
      {suggestions.length > 0 && (
        <div className="p-2">
          <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide px-3 py-2">
            Suggestions
          </h4>
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick(suggestion)}
              className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-background/50 rounded transition-colors"
            >
              <Icon name="Search" size={16} className="text-text-secondary" />
              <span className="text-text-primary">{suggestion}</span>
            </button>
          ))}
        </div>
      )}

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="border-t border-border p-2">
          <div className="flex items-center justify-between px-3 py-2">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide">
              Recent Searches
            </h4>
            <Button
              variant="text"
              size="xs"
              onClick={onClearRecentSearches}
              className="text-text-secondary hover:text-primary"
            >
              Clear
            </Button>
          </div>
          {recentSearches.map((search, index) => (
            <button
              key={index}
              onClick={() => onRecentSearchClick(search)}
              className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-background/50 rounded transition-colors group"
            >
              <Icon name="Clock" size={16} className="text-text-secondary" />
              <span className="text-text-primary flex-1">{search}</span>
              <Icon 
                name="X" 
                size={14} 
                className="text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity" 
              />
            </button>
          ))}
        </div>
      )}

      {/* Trending Queries */}
      {trendingQueries.length > 0 && (
        <div className="border-t border-border p-2">
          <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide px-3 py-2">
            Trending
          </h4>
          {trendingQueries.map((query, index) => (
            <button
              key={index}
              onClick={() => onTrendingClick(query)}
              className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-background/50 rounded transition-colors"
            >
              <Icon name="TrendingUp" size={16} className="text-accent" />
              <span className="text-text-primary">{query}</span>
              <span className="text-xs text-text-secondary ml-auto">#{index + 1}</span>
            </button>
          ))}
        </div>
      )}

      {/* Empty State */}
      {suggestions.length === 0 && recentSearches.length === 0 && trendingQueries.length === 0 && (
        <div className="p-6 text-center">
          <Icon name="Search" size={32} className="text-text-secondary mx-auto mb-2" />
          <p className="text-text-secondary text-sm">Start typing to see suggestions</p>
        </div>
      )}
    </div>
  );
};

export default SearchSuggestions;