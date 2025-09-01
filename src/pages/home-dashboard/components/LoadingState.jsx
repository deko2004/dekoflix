import React from 'react';

const LoadingState = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner Skeleton */}
      <div className="relative w-full h-[70vh] lg:h-[85vh] bg-surface animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl space-y-4">
              <div className="h-12 lg:h-16 bg-surface rounded-md shimmer" />
              <div className="h-20 lg:h-24 bg-surface rounded-md shimmer" />
              <div className="flex space-x-4">
                <div className="h-12 w-32 bg-surface rounded-md shimmer" />
                <div className="h-12 w-40 bg-surface rounded-md shimmer" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Skeletons */}
      <div className="py-8 lg:py-12 space-y-8 lg:space-y-12">
        {[...Array(4)].map((_, sectionIndex) => (
          <div key={sectionIndex} className="mb-8 lg:mb-12">
            {/* Section Title Skeleton */}
            <div className="flex items-center justify-between mb-4 px-4 lg:px-8">
              <div className="h-8 w-48 bg-surface rounded-md shimmer" />
              <div className="h-6 w-20 bg-surface rounded-md shimmer" />
            </div>

            {/* Cards Skeleton */}
            <div className="px-4 lg:px-8">
              <div className="flex space-x-4 overflow-hidden">
                {[...Array(6)].map((_, cardIndex) => (
                  <div
                    key={cardIndex}
                    className="flex-shrink-0 w-40 h-60 bg-surface rounded-lg shimmer"
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingState;