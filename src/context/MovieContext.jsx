import { createContext, useState, useEffect } from "react";

export const MovieContext = createContext();

const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const savedFiles = localStorage.getItem("favorites");
    return savedFiles ? JSON.parse(savedFiles) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  console.log("MovieProvider rendered");
  console.log("Current favorites:", favorites);

  const toggleFavorite = (movie) => {
    console.log("movie recived", movie);

    const isAlreadyFavorite = favorites.some(
      (fav) => fav.imdbID === movie.imdbID,
    );

    if (isAlreadyFavorite) {
      setFavorites(favorites.filter((fav) => fav.imdbID !== movie.imdbID));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <MovieContext.Provider value={{ favorites, setFavorites, toggleFavorite }}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieProvider;
