import React, { useState } from "react";

import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";

const SearchFilters = ({
  filters,
  onFilterChange,
  activeFilters,
  resultCount,
}) => {
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  const handleFilterToggle = (filterType, value) => {
    const currentValues = activeFilters[filterType] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];

    onFilterChange(filterType, newValues);
  };

  const clearAllFilters = () => {
    onFilterChange("clear", null);
  };

  const getActiveFilterCount = () => {
    return Object.values(activeFilters).flat().length;
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
          iconName="Filter"
          iconPosition="left"
          className="w-full"
        >
          Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
        </Button>
      </div>

      {/* Mobile Filter Panel Overlay */}
      {isFilterPanelOpen && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-background/95 backdrop-blur-md pt-8">
          <button
            onClick={() => setIsFilterPanelOpen(false)}
            className="absolute top-4 right-4 z-[110] bg-surface rounded-full p-2 shadow-lg"
            aria-label="Close Filters"
          >
            <Icon name="X" size={24} />
          </button>
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-4">
              <FilterContent
                filters={filters}
                activeFilters={activeFilters}
                onFilterToggle={handleFilterToggle}
                clearAllFilters={clearAllFilters}
                resultCount={resultCount}
              />
            </div>
            <div className="p-4 border-t border-border">
              <Button
                variant="primary"
                onClick={() => setIsFilterPanelOpen(false)}
                className="w-full"
              >
                Show {resultCount} Results
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Filter Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-24 bg-surface rounded-lg p-6 border border-border">
          <FilterContent
            filters={filters}
            activeFilters={activeFilters}
            onFilterToggle={handleFilterToggle}
            clearAllFilters={clearAllFilters}
            resultCount={resultCount}
          />
        </div>
      </div>
    </>
  );
};

const FilterContent = ({
  filters,
  activeFilters,
  onFilterToggle,
  clearAllFilters,
  resultCount,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Filters</h3>
        <Button
          variant="text"
          onClick={clearAllFilters}
          className="text-sm text-text-secondary hover:text-primary"
        >
          Clear All
        </Button>
      </div>

      {/* Genre Filter */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-3">Genre</h4>
        <div className="space-y-2">
          {filters.genres.map((genre) => (
            <label
              key={genre}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={(activeFilters.genres || []).includes(genre)}
                onChange={() => onFilterToggle("genres", genre)}
                className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-text-secondary">{genre}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Content Type Filter */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-3">
          Content Type
        </h4>
        <div className="space-y-2">
          {filters.contentTypes.map((type) => (
            <label
              key={type}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={(activeFilters.contentTypes || []).includes(type)}
                onChange={() => onFilterToggle("contentTypes", type)}
                className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-text-secondary">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Release Year Filter */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-3">
          Release Year
        </h4>
        <div className="space-y-2">
          {filters.releaseYears.map((year) => (
            <label
              key={year}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={(activeFilters.releaseYears || []).includes(year)}
                onChange={() => onFilterToggle("releaseYears", year)}
                className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-text-secondary">{year}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-3">Rating</h4>
        <div className="space-y-2">
          {filters.ratings.map((rating) => (
            <label
              key={rating.value}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={(activeFilters.ratings || []).includes(rating.value)}
                onChange={() => onFilterToggle("ratings", rating.value)}
                className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-text-secondary">
                {rating.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <p className="text-sm text-text-secondary">
          {resultCount} results found
        </p>
      </div>
    </div>
  );
};

export default SearchFilters;
