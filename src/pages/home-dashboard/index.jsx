import React, { useState, useEffect, useMemo, lazy, Suspense } from "react";
import Header from "../../components/ui/Header";
const HeroBanner = lazy(() => import("./components/HeroBanner"));
const MovieCarousel = lazy(() => import("./components/MovieCarousel"));
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import tmdbApi, { getImageUrl } from "../../services/tmdbApi";
import {
  transformMovieData,
  transformTVData,
  addMatchPercentage,
  handleApiError,
  retryApiCall,
} from "../../utils/apiHelpers";
import { useNavigate } from "react-router-dom";
import {
  MovieCacheProvider,
  useMovieCache,
} from "../../context/MovieCacheContext";
import Skeleton from "../../components/ui/Skeleton";

const MemoizedMovieCarousel = React.memo(MovieCarousel);

const HomeDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [movieData, setMovieData] = useState({});
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [loadingUpcoming, setLoadingUpcoming] = useState(false);
  const [loadingTopRated, setLoadingTopRated] = useState(false);
  const navigate = useNavigate();
  const { getCache, setCacheData } = useMovieCache();

  // Load content from TMDB API
  const loadContent = async (retryCount = 0) => {
    try {
      setIsLoading(true);
      setHasError(false);
      setErrorMessage("");

      // Fetch data from multiple TMDB endpoints
      const [
        trendingResponse,
        popularMoviesResponse,
        popularTVResponse,
        nowPlayingResponse,
      ] = await Promise.all([
        retryApiCall(() => tmdbApi.trending.getTrending("all", "week", 1)),
        retryApiCall(() => tmdbApi.movies.getPopular(1)),
        retryApiCall(() => tmdbApi.tv.getPopular(1)),
        retryApiCall(() => tmdbApi.movies.getNowPlaying(1)),
      ]);

      // Transform API data to application format
      const trendingData =
        trendingResponse.data.results?.map((item) => {
          const transformed =
            item.media_type === "movie"
              ? transformMovieData(item)
              : transformTVData(item);
          return {
            ...transformed,
            poster: getImageUrl(transformed.poster, "medium", "poster"),
            backdrop: getImageUrl(transformed.backdrop, "large", "backdrop"),
            duration: item.runtime ? `${item.runtime}m` : "50m",
            quality: "4K",
            genres: Array.isArray(transformed.genres)
              ? transformed.genres.slice(0, 2)
              : [],
          };
        }) || [];

      const popularMoviesData =
        popularMoviesResponse.data.results?.map((item) => {
          const transformed = transformMovieData(item);
          return {
            ...transformed,
            poster: getImageUrl(transformed.poster, "medium", "poster"),
            backdrop: getImageUrl(transformed.backdrop, "large", "backdrop"),
            duration: "1h 30m",
            quality: "HD",
            genres: Array.isArray(transformed.genres)
              ? transformed.genres.slice(0, 2)
              : [],
          };
        }) || [];

      const popularTVData =
        popularTVResponse.data.results?.map((item) => {
          const transformed = transformTVData(item);
          return {
            ...transformed,
            poster: getImageUrl(transformed.poster, "medium", "poster"),
            backdrop: getImageUrl(transformed.backdrop, "large", "backdrop"),
            duration: "50m",
            quality: "4K",
            genres: Array.isArray(transformed.genres)
              ? transformed.genres.slice(0, 2)
              : [],
          };
        }) || [];

      const recentlyAddedData =
        nowPlayingResponse.data.results?.map((item) => {
          const transformed = transformMovieData(item);
          return {
            ...transformed,
            poster: getImageUrl(transformed.poster, "medium", "poster"),
            backdrop: getImageUrl(transformed.backdrop, "large", "backdrop"),
            duration: "2h 0m",
            quality: "HD",
            genres: Array.isArray(transformed.genres)
              ? transformed.genres.slice(0, 2)
              : [],
          };
        }) || [];

      // Add match percentages
      const processedData = {
        trending: addMatchPercentage(trendingData),
        popular: addMatchPercentage(popularMoviesData),
        tvShows: addMatchPercentage(popularTVData),
        recentlyAdded: addMatchPercentage(recentlyAddedData),
      };

      setMovieData(processedData);
    } catch (error) {
      console.error("Error loading content:", error);
      const errorInfo = handleApiError(error);
      setHasError(true);
      setErrorMessage(
        errorInfo.message +
          (retryCount < 2 ? " (سيتم إعادة المحاولة تلقائياً)" : "")
      );
      // Fallback to mock data if API fails
      if (retryCount < 2) {
        setTimeout(() => loadContent(retryCount + 1), 2000); // إعادة المحاولة تلقائياً مرتين
      } else {
        const mockMovieData = {
          trending: [
            {
              id: 1,
              title: "Sample Movie",
              poster: "/placeholder-poster.jpg",
              rating: "8.5",
              year: "2024",
              duration: "1h 45m",
              quality: "4K",
              genres: ["Action", "Thriller"],
              matchPercentage: 98,
            },
          ],
          popular: [],
          tvShows: [],
          recentlyAdded: [],
        };
        setMovieData(mockMovieData);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Lazy-load upcoming movies
  const loadUpcomingMovies = async () => {
    if (upcomingMovies.length > 0) return; // Already loaded
    const cached = getCache("upcomingMovies");
    if (cached) {
      setUpcomingMovies(cached);
      return;
    }
    setLoadingUpcoming(true);
    try {
      const response = await retryApiCall(() => tmdbApi.movies.getUpcoming(1));
      const data =
        response.data.results?.map((item) => {
          const transformed = transformMovieData(item);
          return {
            ...transformed,
            poster: getImageUrl(transformed.poster, "medium", "poster"),
            backdrop: getImageUrl(transformed.backdrop, "large", "backdrop"),
            duration: "2h 0m",
            quality: "HD",
            genres: Array.isArray(transformed.genres)
              ? transformed.genres.slice(0, 2)
              : [],
          };
        }) || [];
      setUpcomingMovies(addMatchPercentage(data));
      setCacheData("upcomingMovies", addMatchPercentage(data));
    } catch (error) {
      // Optionally handle error
    } finally {
      setLoadingUpcoming(false);
    }
  };

  // Lazy-load top rated movies
  const loadTopRatedMovies = async () => {
    if (topRatedMovies.length > 0) return; // Already loaded
    const cached = getCache("topRatedMovies");
    if (cached) {
      setTopRatedMovies(cached);
      return;
    }
    setLoadingTopRated(true);
    try {
      const response = await retryApiCall(() => tmdbApi.movies.getTopRated(1));
      const data =
        response.data.results?.map((item) => {
          const transformed = transformMovieData(item);
          return {
            ...transformed,
            poster: getImageUrl(transformed.poster, "medium", "poster"),
            backdrop: getImageUrl(transformed.backdrop, "large", "backdrop"),
            duration: "2h 0m",
            quality: "HD",
            genres: Array.isArray(transformed.genres)
              ? transformed.genres.slice(0, 2)
              : [],
          };
        }) || [];
      setTopRatedMovies(addMatchPercentage(data));
      setCacheData("topRatedMovies", addMatchPercentage(data));
    } catch (error) {
      // Optionally handle error
    } finally {
      setLoadingTopRated(false);
    }
  };

  useEffect(() => {
    loadContent();
    // تنظيف الحالات عند مغادرة الصفحة
    return () => {
      setUpcomingMovies([]);
      setTopRatedMovies([]);
    };
  }, []);

  const handleRetry = () => {
    loadContent(0);
  };

  // Memoize movie lists to prevent unnecessary re-renders
  const trendingMemo = useMemo(
    () => movieData?.trending || [],
    [movieData.trending]
  );
  const popularMemo = useMemo(
    () => movieData?.popular || [],
    [movieData.popular]
  );
  const tvShowsMemo = useMemo(
    () => movieData?.tvShows || [],
    [movieData.tvShows]
  );
  const recentlyAddedMemo = useMemo(
    () => movieData?.recentlyAdded || [],
    [movieData.recentlyAdded]
  );
  const upcomingMemo = useMemo(() => upcomingMovies, [upcomingMovies]);
  const topRatedMemo = useMemo(() => topRatedMovies, [topRatedMovies]);

  if (isLoading) {
    // عرض سكيليتون مكان الكاروسيل أثناء التحميل
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16 lg:pt-20">
          <div className="py-8 lg:py-12 space-y-8 lg:space-y-12">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex space-x-4 overflow-x-auto">
                {[...Array(6)].map((_, j) => (
                  <Skeleton
                    key={j}
                    className="w-40 h-60 sm:w-44 sm:h-66 rounded-lg"
                  />
                ))}
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (hasError && Object.keys(movieData).length === 0) {
    return <ErrorState onRetry={handleRetry} message={errorMessage} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="pt-16 lg:pt-20">
        <Suspense fallback={<LoadingState />}>
          {/* Hero Banner */}
          <HeroBanner />

          {/* Error notification if API failed but fallback data is shown */}
          {hasError && Object.keys(movieData).length > 0 && (
            <div className="mx-auto max-w-7xl px-4 lg:px-8 mb-4">
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                <p className="text-warning text-sm">
                  {errorMessage} Showing limited content.
                </p>
              </div>
            </div>
          )}

          {/* Movie Carousels */}
          <div className="py-8 lg:py-12 space-y-8 lg:space-y-12">
            {trendingMemo.length > 0 && (
              <MemoizedMovieCarousel
                title="Trending Now"
                movies={trendingMemo}
                cardSize="large"
                showViewAll={true}
                onViewAll={() => navigate(`/all-movies?section=Trending Now`)}
              />
            )}

            {popularMemo.length > 0 && (
              <MemoizedMovieCarousel
                title="Popular Movies"
                movies={popularMemo}
                cardSize="medium"
                showViewAll={true}
                onViewAll={() => navigate(`/all-movies?section=Popular Movies`)}
              />
            )}

            {tvShowsMemo.length > 0 && (
              <MemoizedMovieCarousel
                title="Popular TV Shows"
                movies={tvShowsMemo}
                cardSize="medium"
                showViewAll={true}
                onViewAll={() =>
                  navigate(`/all-movies?section=Popular TV Shows`)
                }
              />
            )}

            {recentlyAddedMemo.length > 0 && (
              <MemoizedMovieCarousel
                title="Now Playing"
                movies={recentlyAddedMemo}
                cardSize="small"
                showViewAll={true}
                onViewAll={() => navigate(`/all-movies?section=Now Playing`)}
              />
            )}
          </div>
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="bg-surface/50 border-t border-border mt-16 lg:mt-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-text-secondary text-sm font-medium mb-4">
                Company
              </h3>
              <ul className="space-y-2">
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Careers
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Press
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-text-secondary text-sm font-medium mb-4">
                Support
              </h3>
              <ul className="space-y-2">
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Help Center
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Contact Us
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Account
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-text-secondary text-sm font-medium mb-4">
                Legal
              </h3>
              <ul className="space-y-2">
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Cookie Policy
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-text-secondary text-sm font-medium mb-4">
                Connect
              </h3>
              <ul className="space-y-2">
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Facebook
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Twitter
                  </button>
                </li>
                <li>
                  <button className="text-text-secondary hover:text-white text-sm transition-colors">
                    Instagram
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-text-secondary text-sm">
              © {new Date().getFullYear()} Netflix Clone. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeDashboard;
