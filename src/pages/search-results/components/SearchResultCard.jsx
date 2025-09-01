import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Image from "../../../components/AppImage";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const SearchResultCard = ({ item }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/movie-detail-view?id=${item.id}`);
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    // Handle play functionality
    console.log("Play clicked for:", item.title);
  };

  const handleAddToListClick = (e) => {
    e.stopPropagation();
    // Handle add to list functionality
    console.log("Add to list clicked for:", item.title);
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return "text-success";
    if (rating >= 6) return "text-warning";
    return "text-error";
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <div
      className="group relative bg-surface rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer card-hover"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={item && item.id ? handleCardClick : undefined}
    >
      {/* Poster Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={item && item.poster ? item.poster : "/no_image.png"}
          alt={item && item.title ? item.title : "No Title"}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Overlay on Hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center space-x-2 mb-2">
              <Button
                variant="primary"
                size="sm"
                iconName="Play"
                iconPosition="left"
                onClick={item && item.id ? handlePlayClick : undefined}
                className="flex-1"
              >
                Play
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Plus"
                onClick={item ? handleAddToListClick : undefined}
                className="w-8 h-8 p-0 bg-surface/20 hover:bg-surface/40"
              />
            </div>
          </div>
        </div>

        {/* Content Type Badge */}
        <div className="absolute top-2 left-2">
          <span
            className={`px-2 py-1 text-xs font-medium rounded ${
              item && item.type === "Movie"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-accent-foreground"
            }`}
          >
            {item && item.type ? item.type : "Movie"}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2 right-2">
          <div className="flex items-center space-x-1 bg-background/80 backdrop-blur-sm rounded px-2 py-1">
            <Icon name="Star" size={12} className="text-warning fill-current" />
            <span
              className={`text-xs font-medium ${getRatingColor(
                Number(item && item.rating ? item.rating : 0)
              )}`}
            >
              {item && item.rating ? Number(item.rating).toFixed(1) : "N/A"}
            </span>
          </div>
        </div>
      </div>

      {/* Content Info */}
      <div className="p-4">
        <h3 className="font-semibold text-text-primary mb-1 line-clamp-2 group-hover:text-primary transition-colors">
          {item && item.title ? item.title : "No Title"}
        </h3>
        <div className="flex items-center space-x-2 text-xs text-text-secondary mb-2">
          <span>{item && item.year ? item.year : "N/A"}</span>
          <span>•</span>
          <span>
            {item && item.duration ? formatDuration(item.duration) : "N/A"}
          </span>
          {item && item.maturityRating && (
            <>
              <span>•</span>
              <span className="px-1 border border-text-secondary rounded text-[10px]">
                {item.maturityRating}
              </span>
            </>
          )}
        </div>
        <div className="flex flex-wrap gap-1 mb-3">
          {item &&
            item.genres &&
            Array.isArray(item.genres) &&
            item.genres.slice(0, 2).map((genre, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-background/50 text-text-secondary rounded"
              >
                {typeof genre === "string"
                  ? genre
                  : genre && genre.name
                  ? genre.name
                  : "N/A"}
              </span>
            ))}
          {item && item.genres && item.genres.length > 2 && (
            <span className="px-2 py-1 text-xs bg-background/50 text-text-secondary rounded">
              +{item.genres.length - 2}
            </span>
          )}
        </div>
        <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
          {item && item.description
            ? item.description
            : "No description available."}
        </p>
        {/* Match Percentage (if available) */}
        {item && item.matchPercentage && (
          <div className="mt-3 flex items-center space-x-2">
            <div className="flex-1 bg-background/50 rounded-full h-1">
              <div
                className="bg-success h-1 rounded-full transition-all duration-500"
                style={{ width: `${item.matchPercentage}%` }}
              />
            </div>
            <span className="text-xs text-success font-medium">
              {item.matchPercentage}% Match
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultCard;
