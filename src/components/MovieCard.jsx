
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const { favorites, toggleFavorite } = useContext(MovieContext);
  const navigate = useNavigate();

  const isFavorite = favorites.some(
    (fav) => fav.imdbID === movie.imdbID
  );

  return (
    <div className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-surface] shadow-lg shadow-black/20 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10">

      {/* Movie Poster */}
      <div
        onClick={() => navigate(`/movies/${movie.imdbID}`)}
        className="relative aspect-2/3 cursor-pointer overflow-hidden 	bg-surface-light"
      >
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : ""}
          alt={movie.Title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 	bg-linear-to-t 	from-background/80 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-blue-300 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
          View Details
        </div>
      </div>

      {/* Movie Information */}
      <div className="flex flex-col gap-3 p-4">

        <div className="min-h-12">
          <h2 className="line-clamp-2 font-display text-base font-bold leading-snug text-white transition-colors duration-300 group-hover:text-blue-400">
            {movie.Title}
          </h2>

          <p className="mt-1 text-xs font-medium text-slate-400">
            {movie.Year}
          </p>
        </div>

        {/* Favorites Button */}
        <button
          onClick={() => toggleFavorite(movie)}
          className={`w-full rounded-xl px-3 py-3 text-sm font-bold transition-all duration-300 active:scale-95 ${
            isFavorite
              ? "border border-blue-400/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20"
              : "	bg-linear-to-r from-[#0052D4] via-[#4364F7] to-[#6FB1FC] text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
          }`}
        >
          {isFavorite ? "♥ Remove from Favorites" : "＋ Add to Favorites"}
        </button>

      </div>
    </div>
  );
};

export default MovieCard;
