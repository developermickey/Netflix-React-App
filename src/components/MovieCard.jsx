import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : "https://via.placeholder.com/500x750"; // fallback if no poster

  if (!movie) {
    return (
      <div className="w-48 h-72 flex items-center justify-center bg-gray-800 text-white rounded-lg">
        No Movie Data
      </div>
    );
  }

  return (
    <div
      className="relative group w-[235px] cursor-pointer overflow-hidden rounded-xl  shadow-lg transform transition duration-300"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      {/* Poster */}
      <img
        src={imageUrl}
        alt={movie.title}
        className="w-full h-72 object-cover group-hover:brightness-75 transition duration-300"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />

      {/* Info Section */}
      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition duration-300">
        <h3 className="text-white text-lg font-semibold truncate">
          {movie.title}
        </h3>
        <p className="text-gray-300 text-sm">{movie.year}</p>

        {/* Actions */}
        <div className="flex gap-2 mt-3">
          <button
            className="px-4 py-1.5 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/movie/${movie.id}`);
            }}
          >
            ▶ Play
          </button>
          <button
            className="px-4 py-1.5 bg-white/20 text-white rounded-md text-sm font-medium hover:bg-white/30 transition"
            onClick={(e) => e.stopPropagation()}
          >
            ＋ My List
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
