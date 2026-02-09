// import {
//   useState,
//   useEffect,
//   createContext,
//   useContext
// } from "react";

// const MovieContext = createContext();

// export const useMovieContext = () => useContext(MovieContext);

// const [favorites, setfavorites] = useState([]);

// useEffect(() => {
//   const storedFavs = localStorage.getItem("favorites");

//   if (storedFavs) setfavorites(JSON.parse(storedFavs));
// }, []);

// useEffect(() => {
//   localStorage.setItem("favorites", JSON.stringify(favorites));
// }, [favorites]);

// // to add in favorites
// const addFavorites = (movie) => {
//   setfavorites((prev) => [...prev, movie]);
// };

// // to remove from favorites
// const removeFavorites = (movieId) => {
//   setfavorites((prev) => prev.filter((movie) => movie.id !== movieId));
// };

// const isFavorite = (movieId) => {
//   return favorites.some((movie) => movie.id === movieId);
// };

// const value = {
//   favorites,
//   addFavorites,
//   removeFavorites,
//   isFavorite,
// };

// export const MovieProvider = ({ Children }) => {
//   return (
//     <MovieContext.Provider value={value}>{Children}</MovieContext.Provider>
//   );
// };



import {
  useState,
  useEffect,
  createContext,
  useContext
} from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {

  const [favorites, setfavorites] = useState([]);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");

    if (storedFavs) setfavorites(JSON.parse(storedFavs));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorites = (movie) => {
    setfavorites((prev) => [...prev, movie]);
  };

  const removeFavorites = (movieId) => {
    setfavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  const value = {
    favorites,
    addFavorites,
    removeFavorites,
    isFavorite,
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};
