import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Image from "../../../components/AppImage";
import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";
import Skeleton from "../../../components/ui/Skeleton";

const MovieCard = ({ movie, size = "medium" }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const sizeClasses = {
    small: "w-32 h-48 sm:w-36 sm:h-54",
    medium: "w-40 h-60 sm:w-44 sm:h-66",
    large: "w-48 h-72 sm:w-52 sm:h-78",
  };

  const handleCardClick = () => {
    navigate(`/movie-detail-view?id=${movie.id}`);
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    navigate(`/movie-detail-view?id=${movie.id}&autoPlay=true`);
  };

  const handleAddToList = (e) => {
    e.stopPropagation();
    // Mock add to list functionality
    console.log("Added to list:", movie.title);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    // Mock like functionality
    console.log("Liked:", movie.title);
  };

  return (
    <div
      className={`relative flex-shrink-0 ${sizeClasses[size]} cursor-pointer group transition-all duration-300 hover:scale-105 hover:z-20`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={movie && movie.id ? handleCardClick : undefined}
    >
      {/* Movie Poster */}
      <div className="relative w-full h-full rounded-lg overflow-hidden shadow-elevation group-hover:shadow-elevation-lg transition-shadow duration-300">
        {!imageLoaded && (
          <Skeleton className="absolute inset-0 w-full h-full flex items-center justify-center" />
        )}

        <Image
          src={movie && movie.poster ? movie.poster : "/no_image.png"}
          alt={movie && movie.title ? movie.title : "No Title"}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/no_image.png";
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rating Badge */}
        {movie && movie.rating && (
          <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-white">
            {movie.rating}
          </div>
        )}

        {/* Quality Badge */}
        {movie && movie.quality && (
          <div className="absolute top-2 right-2 bg-primary px-2 py-1 rounded text-xs font-bold text-white">
            {movie.quality}
          </div>
        )}

        {/* Hover Content */}
        <div
          className={`absolute inset-0 flex flex-col justify-end p-3 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Title */}
          <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2 text-shadow">
            {movie && movie.title ? movie.title : "No Title"}
          </h3>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-xs text-text-secondary mb-3">
            <span>{movie && movie.year ? movie.year : "N/A"}</span>
            {movie && movie.duration && <span>{movie.duration}</span>}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button
              variant="primary"
              size="xs"
              shape="circle"
              iconName="Play"
              onClick={movie && movie.id ? handlePlayClick : undefined}
              className="w-8 h-8 bg-white text-background hover:bg-white/90"
              aria-label="Play movie"
            />
            <Button
              variant="ghost"
              size="xs"
              shape="circle"
              iconName="Plus"
              onClick={movie ? handleAddToList : undefined}
              className="w-8 h-8 bg-surface/80 text-white hover:bg-surface border-2 border-white/20"
              aria-label="Add to list"
            />
            <Button
              variant="ghost"
              size="xs"
              shape="circle"
              iconName="ThumbsUp"
              onClick={movie ? handleLike : undefined}
              className="w-8 h-8 bg-surface/80 text-white hover:bg-surface border-2 border-white/20"
              aria-label="Like movie"
            />
          </div>

          {/* Genre Tags */}
          {movie &&
            movie.genres &&
            Array.isArray(movie.genres) &&
            movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {movie.genres.slice(0, 2).map((genre, index) => (
                  <span
                    key={index}
                    className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium"
                  >
                    {typeof genre === "string"
                      ? genre
                      : genre && genre.name
                      ? genre.name
                      : "N/A"}
                  </span>
                ))}
              </div>
            )}
        </div>

        {/* Loading State */}
        {!imageLoaded && <div className="absolute inset-0 shimmer" />}
      </div>

      {/* Match Percentage (Netflix-style) */}
      {movie && movie.matchPercentage && (
        <div
          className={`absolute -bottom-2 left-2 bg-accent text-background px-2 py-1 rounded text-xs font-bold transition-all duration-300 ${
            isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          {movie.matchPercentage}% Match
        </div>
      )}
    </div>
  );
};

export default MovieCard;
