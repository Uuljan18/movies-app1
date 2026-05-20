import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieById } from "../services/api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    if (id) {
      getMovieById(id).then((data) => {
        setMovie(data);
      });
    }
  }, [id]);

  if (!movie) {
    return <p className="p-6">Загрузка...</p>;
  }

  const title = movie.originalTitle || movie.primaryTitle || "Без названия";
  const year = movie.startYear || "N/A";
  const rating = movie?.rating?.aggregateRating || "N/A";
  const minutes = movie?.runtimeSeconds 
        ? Math.floor(movie.runtimeSeconds / 60) 
        : "N/A";

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Link to="/" className="text-blue-600">
        Назад
      </Link>

      <div className="bg-white rounded-lg shadow p-6 mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {movie.primaryImage?.url && (
          <img
            src={movie.primaryImage.url}
            alt={title}
            className="w-full max-h-[500px] object-cover rounded-lg"
          />
        )}

        <div>
          <h1 className="text-3xl font-bold mb-4">{title}</h1>

          <div className="mb-4 text-slate-700 space-y-2">
            <p>Год: {year}</p>
            <p>Рейтинг: {rating}</p>
            <p>Минуты: {minutes}</p>
          </div>

          <p className="text-slate-700">
            {movie?.plot || "Описание не найдено."}
          </p>
        </div>
      </div>
    </div>
  );
}
