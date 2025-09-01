import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedMovies = ({ movies }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const itemsPerView = {
    mobile: 2,
    tablet: 3,
    desktop: 5
  };

  const handlePrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    const maxIndex = movies.length - itemsPerView.desktop;
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const handleMovieClick = (movieId) => {
    navigate(`/movie-detail-view?id=${movieId}`);
  };

  const canScrollPrev = currentIndex > 0;
  const canScrollNext = currentIndex < movies.length - itemsPerView.desktop;

  return (
    <div className="bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-text-primary">
            More Like This
          </h2>
          
          <div className="hidden lg:flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="ChevronLeft"
              onClick={handlePrevious}
              disabled={!canScrollPrev}
              className="w-10 h-10"
            >
              <span className="sr-only">Previous</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="ChevronRight"
              onClick={handleNext}
              disabled={!canScrollNext}
              className="w-10 h-10"
            >
              <span className="sr-only">Next</span>
            </Button>
          </div>
        </div>

        {/* Desktop Carousel */}
        <div className="hidden lg:block relative overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView.desktop)}%)` }}
          >
            {movies.map((movie, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-1/5 px-2"
              >
                <div 
                  className="group cursor-pointer"
                  onClick={() => handleMovieClick(movie.id)}
                >
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-3 card-hover">
                    <Image
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="Play" size={20} color="white" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-text-primary font-medium text-sm mb-1 truncate">
                    {movie.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>{movie.year}</span>
                    <div className="flex items-center">
                      <Icon name="Star" size={12} className="text-warning fill-current mr-1" />
                      <span>{movie.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Grid */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {movies.slice(0, 6).map((movie, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => handleMovieClick(movie.id)}
              >
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-3 card-hover">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="Play" size={20} color="white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-text-primary font-medium text-sm mb-1 truncate">
                  {movie.title}
                </h3>
                <div className="flex items-center justify-between text-xs text-text-secondary">
                  <span>{movie.year}</span>
                  <div className="flex items-center">
                    <Icon name="Star" size={12} className="text-warning fill-current mr-1" />
                    <span>{movie.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button
              variant="outline"
              onClick={() => navigate('/home-dashboard')}
            >
              View All Movies
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedMovies;