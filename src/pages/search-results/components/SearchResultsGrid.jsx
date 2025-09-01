import React from "react";
import SearchResultCard from "./SearchResultCard";

const SearchResultsGrid = ({ results, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-surface rounded-lg overflow-hidden border border-border">
              <div className="aspect-[2/3] bg-background/50 shimmer" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-background/50 rounded shimmer" />
                <div className="h-3 bg-background/50 rounded w-3/4 shimmer" />
                <div className="h-3 bg-background/50 rounded w-1/2 shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {results.map((item) => (
        <SearchResultCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default SearchResultsGrid;
