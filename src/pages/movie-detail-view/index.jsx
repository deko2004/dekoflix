import React, { useState, useEffect, lazy, Suspense } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "../../components/ui/Header";
const MovieHero = lazy(() => import("./components/MovieHero"));
const MovieInfo = lazy(() => import("./components/MovieInfo"));
const Breadcrumb = lazy(() => import("./components/Breadcrumb"));
const RelatedMovies = lazy(() => import("./components/RelatedMovies"));
import tmdbApi, { getImageUrl } from "../../services/tmdbApi";
import {
  transformMovieData,
  transformTVData,
  handleApiError,
  retryApiCall,
  formatRuntime,
  formatReleaseDate,
} from "../../utils/apiHelpers";

const MovieDetailView = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [error, setError] = useState(null);

  // Load movie details from TMDB API
  const loadMovieDetails = async (movieId, mediaType = "movie") => {
    try {
      setLoading(true);
      setError(null);

      const movieDetailsResponse =
        mediaType === "movie"
          ? await retryApiCall(() => tmdbApi.movies.getDetails(movieId))
          : await retryApiCall(() => tmdbApi.tv.getDetails(movieId));

      const movieData = movieDetailsResponse.data;

      // Transform the data
      const transformedMovie = {
        id: movieData.id || "N/A",
        title: movieData.title || movieData.name || "No Title",
        releaseYear: movieData.release_date
          ? new Date(movieData.release_date).getFullYear()
          : movieData.first_air_date
          ? new Date(movieData.first_air_date).getFullYear()
          : "N/A",
        releaseDate:
          formatReleaseDate(
            movieData.release_date || movieData.first_air_date
          ) || "N/A",
        runtime:
          formatRuntime(movieData.runtime || movieData.episode_run_time?.[0]) ||
          "N/A",
        maturityRating: movieData.adult ? "R" : "PG-13",
        rating: movieData.vote_average?.toFixed(1) || "N/A",
        imdbRating: movieData.vote_average?.toFixed(1) || "N/A",
        genres:
          Array.isArray(movieData.genres) && movieData.genres.length > 0
            ? movieData.genres.map((genre) => genre.name || "Unknown")
            : ["Unknown"],
        language: movieData.original_language
          ? movieData.original_language.toUpperCase()
          : "N/A",
        director:
          movieData.credits?.crew?.find((person) => person.job === "Director")
            ?.name || "Unknown",
        writer:
          movieData.credits?.crew?.find(
            (person) => person.job === "Writer" || person.job === "Screenplay"
          )?.name || "Unknown",
        budget: movieData.budget
          ? `$${(movieData.budget / 1000000).toFixed(0)} million`
          : "N/A",
        boxOffice: movieData.revenue
          ? `$${(movieData.revenue / 1000000).toFixed(0)} million`
          : "N/A",
        synopsis: movieData.overview || "No synopsis available.",
        fullSynopsis: movieData.overview || "No detailed synopsis available.",
        backdropImage:
          getImageUrl(movieData.backdrop_path, "large", "backdrop") ||
          "/no_image.png",
        posterImage:
          getImageUrl(movieData.poster_path, "large", "poster") ||
          "/no_image.png",
        cast:
          Array.isArray(movieData.credits?.cast) &&
          movieData.credits.cast.length > 0
            ? movieData.credits.cast.slice(0, 8).map((person) => ({
                name: person.name || "Unknown",
                character: person.character || "",
                image:
                  getImageUrl(person.profile_path, "medium", "profile") ||
                  "/no_image.png",
              }))
            : [],
        reviews:
          Array.isArray(movieData.reviews?.results) &&
          movieData.reviews.results.length > 0
            ? movieData.reviews.results.slice(0, 3).map((review) => ({
                author: review.author || "Anonymous",
                rating: Math.floor(Math.random() * 2) + 4, // Mock rating
                content:
                  review.content?.length > 300
                    ? review.content.substring(0, 300) + "..."
                    : review.content || "No review content.",
              }))
            : [],
        awards: [], // TMDB doesn't provide awards data
        similarMovies:
          Array.isArray(movieData.similar?.results) &&
          movieData.similar.results.length > 0
            ? movieData.similar.results.slice(0, 6).map((item) => {
                const transformed =
                  mediaType === "movie"
                    ? transformMovieData(item)
                    : transformTVData(item);
                return {
                  id: transformed.id || "N/A",
                  title: transformed.title || "No Title",
                  year: transformed.year || "N/A",
                  rating: transformed.rating || "N/A",
                  poster:
                    getImageUrl(transformed.poster, "medium", "poster") ||
                    "/no_image.png",
                };
              })
            : [],
      };

      setMovie(transformedMovie);
    } catch (error) {
      console.error("Error loading movie details:", error);
      const errorInfo = handleApiError(error);
      setError(errorInfo.message);

      // Fallback to mock data
      const mockMovieData = {
        id: movieId,
        title: "Content Not Available",
        releaseYear: "2024",
        releaseDate: "Information not available",
        runtime: "N/A",
        maturityRating: "NR",
        rating: "N/A",
        imdbRating: "N/A",
        genres: ["Unknown"],
        language: "EN",
        director: "Unknown",
        writer: "Unknown",
        budget: "N/A",
        boxOffice: "N/A",
        synopsis:
          "This content is currently not available. Please try again later.",
        fullSynopsis:
          "This content is currently not available. Please try again later.",
        backdropImage: null,
        posterImage: null,
        cast: [],
        reviews: [],
        awards: [],
        similarMovies: [],
      };
      setMovie(mockMovieData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const movieId = searchParams.get("id");
    const mediaType = searchParams.get("type") || "movie";

    if (movieId) {
      loadMovieDetails(movieId, mediaType);
    } else {
      // Default to a sample movie if no ID provided
      loadMovieDetails("550", "movie"); // Fight Club as default
    }
  }, [searchParams]);

  const handlePlay = () => {
    console.log("Playing movie:", movie?.title);
  };

  const handleAddToList = () => {
    setIsInWatchlist(!isInWatchlist);
    console.log(
      isInWatchlist ? "Removed from watchlist" : "Added to watchlist"
    );
  };

  const handleRate = () => {
    console.log("Rating movie:", movie?.title);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: movie?.title,
        text: movie?.synopsis,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      console.log("Link copied to clipboard");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 lg:pt-20">
          {/* Loading Hero */}
          <div className="min-h-[60vh] lg:min-h-[80vh] bg-surface animate-pulse">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
              <div className="max-w-2xl space-y-4">
                <div className="h-12 lg:h-16 bg-background/50 rounded"></div>
                <div className="h-4 bg-background/50 rounded w-3/4"></div>
                <div className="h-4 bg-background/50 rounded w-1/2"></div>
                <div className="flex space-x-4 mt-8">
                  <div className="h-12 w-32 bg-background/50 rounded"></div>
                  <div className="h-12 w-32 bg-background/50 rounded"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Loading Content */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-surface rounded-lg p-6 animate-pulse">
                  <div className="h-6 bg-background/50 rounded mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-background/50 rounded"></div>
                    <div className="h-4 bg-background/50 rounded w-5/6"></div>
                    <div className="h-4 bg-background/50 rounded w-4/6"></div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-surface rounded-lg p-6 animate-pulse">
                  <div className="h-6 bg-background/50 rounded mb-4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-background/50 rounded"></div>
                    <div className="h-4 bg-background/50 rounded"></div>
                    <div className="h-4 bg-background/50 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 lg:pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-text-primary mb-4">
              Content Not Found
            </h1>
            <p className="text-text-secondary mb-8">
              {error || "The content you're looking for doesn't exist."}
            </p>
            <button
              onClick={() => navigate("/home-dashboard")}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pt-16 lg:pt-20">
        {error && (
          <div className="mx-auto max-w-7xl px-4 lg:px-8 mb-4">
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <p className="text-warning text-sm">
                {error} Some information may be limited.
              </p>
            </div>
          </div>
        )}

        <Breadcrumb movie={movie} />

        <Suspense fallback={<div>Loading...</div>}>
          <MovieHero
            movie={movie}
            onPlay={handlePlay}
            onAddToList={handleAddToList}
            onRate={handleRate}
            onShare={handleShare}
          />
        </Suspense>

        <Suspense fallback={<div>Loading...</div>}>
          <MovieInfo movie={movie} />
        </Suspense>

        {movie?.similarMovies?.length > 0 && (
          <Suspense fallback={<div>Loading...</div>}>
            <RelatedMovies movies={movie.similarMovies} />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default MovieDetailView;
