import "../css/Favourite.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

export default function favourites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className="favourites">
        <h2>Your Favorites</h2>
      <div className="movies-grid">
        {favorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
      </div>
    );
  }
  return (
    <div className="favourites-empty">
      <h2>No Foavourite Movies Yet</h2>
      <p>Start adding movies to your favourite and they will appear here</p>
    </div>
  );
}
