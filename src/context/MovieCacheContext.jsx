import React, { createContext, useContext, useState } from "react";

const MovieCacheContext = createContext();

export const MovieCacheProvider = ({ children }) => {
  const [cache, setCache] = useState({});

  const getCache = (key) => cache[key];
  const setCacheData = (key, data) =>
    setCache((prev) => ({ ...prev, [key]: data }));

  return (
    <MovieCacheContext.Provider value={{ getCache, setCacheData }}>
      {children}
    </MovieCacheContext.Provider>
  );
};

export const useMovieCache = () => useContext(MovieCacheContext);
