import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MovieCard from "../home-dashboard/components/MovieCard";
import Button from "../../components/ui/Button";

const AllMovies = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { section, movies } = location.state || {};

  // يمكنك تغيير هذا الرقم لتحديد عدد الأفلام المعروضة في صفحة All Movies فقط
  const MOVIES_LIMIT = 40;
  const displayedMovies = movies ? movies.slice(0, MOVIES_LIMIT) : [];

  if (!displayedMovies || displayedMovies.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4 text-white">No movies found.</h1>
        <Button onClick={() => navigate(-1)} variant="primary">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-white">
            {section || "All Movies"}
          </h1>
          <Button onClick={() => navigate(-1)} variant="secondary">
            Back
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {displayedMovies.map((movie, idx) => (
            <MovieCard key={movie.id || idx} movie={movie} size="large" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllMovies;
