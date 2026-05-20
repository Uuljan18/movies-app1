import { useEffect, useState } from "react";
import { boardMovies, searchMovies } from "../services/api";
import SearchBar from "../components/SearchBar";
import MoviesList from "../components/MoviesList";

export default function Home() {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    boardMovies().then((data) => {
      setMovies(data.titles || []);
    });
  }, []);

  const handleSearch = (query: string) => {
    searchMovies(query).then((data) => {
      setMovies(data.titles || []);
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
          Поиск популярных фильмов и сериалов
        </h1>
        <p className="text-slate-600 mb-6">
          Здесь вы можете найти информацию о популярных фильмах и сериалах, а также добавить их в избранное.
        </p>
        <SearchBar onSearch={handleSearch} />
      </div>

      <MoviesList movies={movies} />
    </div>
  );
}
