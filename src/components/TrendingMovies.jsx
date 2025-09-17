import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";

const TrendingMovies = ({addToWatchlist}) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const proxy = "https://api.allorigins.win/get?url=";
        const url = encodeURIComponent(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=58d3e17a55af16c499d0be83bf795a13&language=en-US&page=${page}`
        );

        const res = await fetch(`${proxy}${url}`);
        const data = await res.json();
        const moviesData = JSON.parse(data.contents);

        setMovies(moviesData.results);
        setTotalPages(moviesData.total_pages); // ✅ set total pages
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [page]);

  if (loading)
    return (
      <div className="text-center py-10 text-2xl font-bold">Loading...</div>
    );

  return (
    <div className="w-full container mx-auto">
      <div className="flex items-center justify-between py-10">
        <h3 className="text-2xl font-semibold">Trending Movies</h3>
        <button className="px-4 py-2 bg-red-500 text-white rounded-md">
          View All
        </button>
      </div>

      <div className="flex flex-wrap mx-auto gap-6">
        {movies?.map((movie) => (
          <MovieCard key={movie.id} movie={movie} addToWatchlist={addToWatchlist} />
        ))}
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default TrendingMovies;
