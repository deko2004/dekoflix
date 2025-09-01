import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptySearchState = ({ searchQuery, onSuggestionClick, onClearSearch }) => {
  const suggestions = [
    "action movies",
    "comedy series",
    "thriller",
    "documentary",
    "sci-fi",
    "romance"
  ];

  const popularSearches = [
    "Stranger Things",
    "The Witcher",
    "Squid Game",
    "Money Heist",
    "Bridgerton",
    "Ozark"
  ];

  return (
    <div className="text-center py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <Icon name="Search" size={64} className="text-text-secondary mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-text-primary mb-2">
            No results found for "{searchQuery}"
          </h2>
          <p className="text-text-secondary">
            We couldn't find any movies or shows matching your search. Try adjusting your search terms or explore our suggestions below.
          </p>
        </div>

        <div className="space-y-6">
          {/* Search Suggestions */}
          <div>
            <h3 className="text-sm font-medium text-text-primary mb-3">Try searching for:</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => onSuggestionClick(suggestion)}
                  className="text-sm"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>

          {/* Popular Searches */}
          <div>
            <h3 className="text-sm font-medium text-text-primary mb-3">Popular searches:</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {popularSearches.map((search, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => onSuggestionClick(search)}
                  className="text-sm text-text-secondary hover:text-primary"
                >
                  {search}
                </Button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              onClick={onClearSearch}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Clear Search
            </Button>
            <Button
              variant="outline"
              onClick={() => window.history.back()}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Go Back
            </Button>
          </div>
        </div>

        {/* Search Tips */}
        <div className="mt-8 p-4 bg-surface rounded-lg border border-border text-left">
          <h4 className="text-sm font-medium text-text-primary mb-2">Search Tips:</h4>
          <ul className="text-sm text-text-secondary space-y-1">
            <li>• Check your spelling</li>
            <li>• Try more general keywords</li>
            <li>• Use different search terms</li>
            <li>• Browse by genre or year</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EmptySearchState;