import { Link } from "react-router-dom";
import { useFavorites } from "../context/favorites-context";
import type React from "react";

export default function MovieCard({ movie }: { movie: any }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  const favorite = isFavorite(movie.id);
  const title = movie.primaryTitle || movie.originalTitle || "N/A";
  const year = movie.startYear || "N/A";
  const rating =
    movie.rating?.aggregateRating || "N/A";
  const minutes = movie.runtimeSeconds
    ? Math.floor(movie.runtimeSeconds / 60)
    : "N/A";

  const handleFavorites = (e: React.MouseEvent) => {
    e.preventDefault();

    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow border overflow-hidden">
      <Link to={`/movie/${movie.id}`}>
        {movie.primaryImage?.url ? (
          <img
            src={movie.primaryImage.url}
            alt={title}
            className="w-full h-72 object-cover"
          />
        ) : (
          <div className="w-full h-72 bg-slate-200 flex items-center justify-center">
            Нет постера
          </div>
        )}

        <div className="p-4">
          <h3 className="font-bold text-lg mb-3">{title}</h3>

          <div className="text-sm text-slate-600 space-y-1">
            <p>Год: {year}</p>
            <p>Рейтинг: {rating}</p>
            <p>Минуты: {minutes}</p>
          </div>
        </div>
      </Link>

      <div className="p-4 pt-0">
        <button
          onClick={handleFavorites}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          {favorite ? "Удалить" : "В избранное"}
        </button>
      </div>
    </div>
  );
}
