import Movieslist from "../components/MoviesList";
import { useFavorites } from "../context/favorites-context";
import { useEffect, useState } from "react";
import { getMoviesByIds } from "../services/api";

export default function Favorites() {
  const { favorites } = useFavorites();
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    if (favorites.length === 0) {
      setMovies([]);
      return;
    }

    getMoviesByIds(favorites).then((data) => {
      setMovies(data);
    });
  }, [favorites]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Избранное</h1>

      {movies.length === 0 ? (
        <p className="bg-white rounded-lg shadow p-6 text-slate-600">
          Пока нет избранных фильмов.
        </p>
      ) : (
        <Movieslist movies={movies} />
      )}
    </div>
  );
}
