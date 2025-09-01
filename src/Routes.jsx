import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import HomeDashboard from "pages/home-dashboard";
import SearchResults from "pages/search-results";
import AuthenticationLoginRegister from "pages/authentication-login-register";
import MovieDetailView from "pages/movie-detail-view";
import UserProfileSettings from "pages/user-profile-settings";
import NotFound from "pages/NotFound";
import AllMovies from "pages/all-movies";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your routes here */}
          <Route path="/" element={<HomeDashboard />} />
          <Route path="/home-dashboard" element={<HomeDashboard />} />
          <Route path="/search-results" element={<SearchResults />} />
          <Route
            path="/authentication-login-register"
            element={<AuthenticationLoginRegister />}
          />
          <Route path="/movie-detail-view" element={<MovieDetailView />} />
          <Route
            path="/user-profile-settings"
            element={<UserProfileSettings />}
          />
          <Route path="/all-movies" element={<AllMovies />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
