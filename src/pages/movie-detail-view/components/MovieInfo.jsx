import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MovieInfo = ({ movie }) => {
  const [expandedSection, setExpandedSection] = useState('synopsis');

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Synopsis Section */}
          <div className="bg-surface rounded-lg p-6">
            <button
              onClick={() => toggleSection('synopsis')}
              className="flex items-center justify-between w-full text-left mb-4 lg:cursor-default"
            >
              <h2 className="text-xl font-semibold text-text-primary">Synopsis</h2>
              <Icon 
                name="ChevronDown" 
                size={20} 
                className={`lg:hidden transition-transform ${
                  expandedSection === 'synopsis' ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            <div className={`${expandedSection === 'synopsis' ? 'block' : 'hidden'} lg:block`}>
              <p className="text-text-secondary leading-relaxed mb-4">
                {movie.fullSynopsis}
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Director:</span>
                  <p className="text-text-primary font-medium">{movie.director}</p>
                </div>
                <div>
                  <span className="text-text-secondary">Writer:</span>
                  <p className="text-text-primary font-medium">{movie.writer}</p>
                </div>
                <div>
                  <span className="text-text-secondary">Language:</span>
                  <p className="text-text-primary font-medium">{movie.language}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cast Section */}
          <div className="bg-surface rounded-lg p-6">
            <button
              onClick={() => toggleSection('cast')}
              className="flex items-center justify-between w-full text-left mb-4 lg:cursor-default"
            >
              <h2 className="text-xl font-semibold text-text-primary">Cast & Crew</h2>
              <Icon 
                name="ChevronDown" 
                size={20} 
                className={`lg:hidden transition-transform ${
                  expandedSection === 'cast' ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            <div className={`${expandedSection === 'cast' ? 'block' : 'hidden'} lg:block`}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {movie.cast.map((actor, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 rounded-full overflow-hidden bg-surface">
                      <Image
                        src={actor.image}
                        alt={actor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-text-primary text-sm font-medium">{actor.name}</p>
                    <p className="text-text-secondary text-xs">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-surface rounded-lg p-6">
            <button
              onClick={() => toggleSection('reviews')}
              className="flex items-center justify-between w-full text-left mb-4 lg:cursor-default"
            >
              <h2 className="text-xl font-semibold text-text-primary">Reviews</h2>
              <Icon 
                name="ChevronDown" 
                size={20} 
                className={`lg:hidden transition-transform ${
                  expandedSection === 'reviews' ? 'rotate-180' : ''
                }`} 
              />
            </button>
            
            <div className={`${expandedSection === 'reviews' ? 'block' : 'hidden'} lg:block space-y-4`}>
              {movie.reviews.map((review, index) => (
                <div key={index} className="border-b border-border pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {review.author.charAt(0)}
                        </span>
                      </div>
                      <span className="text-text-primary font-medium">{review.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={16}
                          className={i < review.rating ? 'text-warning fill-current' : 'text-text-secondary'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{review.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Movie Stats */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Release Date:</span>
                <span className="text-text-primary">{movie.releaseDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Runtime:</span>
                <span className="text-text-primary">{movie.runtime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Budget:</span>
                <span className="text-text-primary">{movie.budget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Box Office:</span>
                <span className="text-text-primary">{movie.boxOffice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">IMDb Rating:</span>
                <span className="text-text-primary flex items-center">
                  {movie.imdbRating}
                  <Icon name="Star" size={14} className="text-warning fill-current ml-1" />
                </span>
              </div>
            </div>
          </div>

          {/* Awards */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Awards</h3>
            <div className="space-y-2">
              {movie.awards.map((award, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="Award" size={16} className="text-warning" />
                  <span className="text-text-secondary text-sm">{award}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Similar Movies */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">More Like This</h3>
            <div className="space-y-3">
              {movie.similarMovies.map((similar, index) => (
                <div key={index} className="flex space-x-3 cursor-pointer hover:bg-background/50 rounded p-2 transition-colors">
                  <div className="w-16 h-24 flex-shrink-0 rounded overflow-hidden">
                    <Image
                      src={similar.poster}
                      alt={similar.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-text-primary font-medium text-sm truncate">{similar.title}</h4>
                    <p className="text-text-secondary text-xs mt-1">{similar.year}</p>
                    <div className="flex items-center mt-2">
                      <Icon name="Star" size={12} className="text-warning fill-current" />
                      <span className="text-text-secondary text-xs ml-1">{similar.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieInfo;