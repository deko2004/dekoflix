import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MovieHero = ({ movie, onPlay, onAddToList, onRate, onShare }) => {
  const [isTrailerPlaying, setIsTrailerPlaying] = useState(false);

  const handleTrailerPlay = () => {
    setIsTrailerPlaying(true);
  };

  const handleTrailerClose = () => {
    setIsTrailerPlaying(false);
  };

  return (
    <div className="relative min-h-[60vh] lg:min-h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={movie.backdropImage}
          alt={`${movie.title} backdrop`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-end min-h-[60vh] lg:min-h-[80vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16 w-full">
          <div className="max-w-2xl">
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-text-primary mb-4 text-shadow-lg">
              {movie.title}
            </h1>

            {/* Movie Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-text-secondary">
              <span className="text-accent font-semibold">{movie.rating}</span>
              <span>{movie.releaseYear}</span>
              <span>{movie.runtime}</span>
              <span className="px-2 py-1 bg-surface/80 rounded text-xs font-medium">
                {movie.maturityRating}
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres.map((genre, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-surface/60 text-text-primary text-sm rounded-full"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Synopsis */}
            <p className="text-text-primary text-base lg:text-lg leading-relaxed mb-8 max-w-xl">
              {movie.synopsis}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                iconName="Play"
                iconPosition="left"
                onClick={onPlay}
                className="w-full sm:w-auto"
              >
                Play
              </Button>
              
              <Button
                variant="secondary"
                size="lg"
                iconName="Plus"
                iconPosition="left"
                onClick={onAddToList}
                className="w-full sm:w-auto"
              >
                My List
              </Button>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="lg"
                  iconName="ThumbsUp"
                  onClick={onRate}
                  className="flex-1 sm:flex-none"
                >
                  <span className="sr-only">Rate</span>
                </Button>
                
                <Button
                  variant="ghost"
                  size="lg"
                  iconName="Share"
                  onClick={onShare}
                  className="flex-1 sm:flex-none"
                >
                  <span className="sr-only">Share</span>
                </Button>

                <Button
                  variant="ghost"
                  size="lg"
                  iconName="PlayCircle"
                  onClick={handleTrailerPlay}
                  className="flex-1 sm:flex-none"
                >
                  <span className="sr-only">Trailer</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {isTrailerPlaying && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden">
            <button
              onClick={handleTrailerClose}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            >
              <Icon name="X" size={24} color="white" />
            </button>
            
            <div className="w-full h-full flex items-center justify-center bg-surface">
              <div className="text-center">
                <Icon name="Play" size={64} className="text-primary mx-auto mb-4" />
                <p className="text-text-secondary">Trailer would play here</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieHero;