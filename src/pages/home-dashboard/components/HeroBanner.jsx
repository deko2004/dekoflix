import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Image from "../../../components/AppImage";
import Button from "../../../components/ui/Button";
import tmdbApi, { getImageUrl } from "../../../services/tmdbApi";
import { transformMovieData, transformTVData } from "../../../utils/apiHelpers";

const HeroBanner = () => {
  const navigate = useNavigate();
  const [currentHero, setCurrentHero] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [heroContent, setHeroContent] = useState([]);

  useEffect(() => {
    let interval;
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // جلب بيانات الترند من TMDB (أفلام ومسلسلات)
        const trendingRes = await tmdbApi.trending.getTrending(
          "all",
          "week",
          1
        );
        const results = trendingRes.data.results || [];
        // تحويل البيانات
        const heroes = results.slice(0, 5).map((item) => {
          const isMovie = item.media_type === "movie" || item.title;
          const data = isMovie
            ? transformMovieData(item)
            : transformTVData(item);
          return {
            id: data.id,
            title: data.title,
            description: data.overview,
            backgroundImage: getImageUrl(data.backdrop, "large", "backdrop"),
            genre:
              Array.isArray(data.genres) && data.genres.length > 0
                ? typeof data.genres[0] === "string"
                  ? data.genres[0]
                  : data.genres[0].name
                : "",
            rating: item.adult ? "18+" : data.rating || "PG",
            year: data.year,
            duration:
              item.media_type === "tv"
                ? item.number_of_seasons
                  ? `${item.number_of_seasons} Seasons`
                  : "TV Show"
                : item.runtime
                ? `${item.runtime}m`
                : "Movie",
          };
        });
        setHeroContent(heroes);
        setIsLoading(false);
        interval = setInterval(() => {
          setCurrentHero((prev) => (prev + 1) % heroes.length);
        }, 8000);
      } catch (e) {
        setHeroContent([]);
        setIsLoading(false);
      }
    };
    fetchData();
    return () => interval && clearInterval(interval);
  }, []);

  const handlePlayClick = () => {
    if (!heroContent[currentHero]) return;
    navigate("/movie-detail-view", {
      state: { movieId: heroContent[currentHero].id },
    });
  };

  const handleMoreInfoClick = () => {
    if (!heroContent[currentHero]) return;
    navigate("/movie-detail-view", {
      state: { movieId: heroContent[currentHero].id, showInfo: true },
    });
  };

  const handleHeroChange = (index) => {
    setCurrentHero(index);
  };

  if (isLoading) {
    return (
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
    );
  }

  if (!heroContent.length) return null;
  const hero = heroContent[currentHero];

  return (
    <div className="relative w-full h-[70vh] lg:h-[85vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={hero.backgroundImage}
          alt={hero.title}
          className="w-full h-full object-cover blur-to-sharp loaded"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-end">
        <div className="w-full p-4 lg:p-8 pb-16 lg:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl space-y-4 lg:space-y-6">
              {/* Meta Info */}
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <span className="bg-primary px-2 py-1 rounded text-xs font-medium text-white">
                  {hero.rating}
                </span>
                <span>{hero.year}</span>
                <span>{hero.duration}</span>
                <span className="bg-accent/20 text-accent px-2 py-1 rounded text-xs font-medium">
                  {hero.genre}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white text-shadow-lg leading-tight">
                {hero.title}
              </h1>

              {/* Description */}
              <p className="text-base lg:text-lg text-text-primary text-shadow max-w-xl leading-relaxed">
                {hero.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  iconName="Play"
                  iconPosition="left"
                  onClick={handlePlayClick}
                  className="bg-red text-background hover:bg-red/90 font-semibold shadow-elevation"
                >
                  Play
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  iconName="Info"
                  iconPosition="left"
                  onClick={handleMoreInfoClick}
                  className="bg-surface/80 text-white hover:bg-surface border-0 font-semibold shadow-elevation backdrop-blur-sm"
                >
                  More Info
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Indicators */}
      <div className="absolute bottom-4 right-4 lg:bottom-8 lg:right-8 flex space-x-2">
        {heroContent.map((_, index) => (
          <button
            key={index}
            onClick={() => handleHeroChange(index)}
            className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full transition-all duration-300 ${
              index === currentHero
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Show hero ${index + 1}`}
          />
        ))}
      </div>

      {/* Age Rating Badge */}
      <div className="absolute top-4 right-4 lg:top-8 lg:right-8 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-md">
        <span className="text-sm font-medium text-white">{hero.rating}</span>
      </div>
    </div>
  );
};

export default HeroBanner;
