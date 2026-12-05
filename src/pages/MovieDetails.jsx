
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/omdb";
import { MovieContext } from "../context/MovieContext";

const MovieDetails = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { favorites, toggleFavorite } = useContext(MovieContext);

  const { id } = useParams();

  const isFavorite =
    movie && favorites.some((fav) => fav.imdbID === movie.imdbID);

  useEffect(() => {
    setLoading(true);

    getMovieDetails(id)
      .then((res) => {
        setMovie(res.Response === "False" ? null : res);
      })
      .catch((err) => {
        console.log(err);
        setMovie(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5">
        <div className="text-center">
          <p className="text-5xl">🎬</p>
          <h2 className="mt-5 font-display text-2xl font-bold text-white">
            Movie Not Found
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            We couldn't load the movie details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">

      {/* Cinematic Hero */}
      <section className="relative overflow-hidden border-b border-white/5 bg-linear-to-b from-[#101e3b] to-background">

        <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-14 md:grid-cols-[280px_1fr] md:py-20 lg:grid-cols-[340px_1fr] lg:gap-16 lg:px-8">

          {/* Poster */}
          <div className="mx-auto w-full max-w-70 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-blue-950/40 transition-transform duration-500 hover:scale-[1.02] md:max-w-none">
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : ""}
              alt={movie.Title}
              className="	aspect-2/3 w-full object-cover"
            />
          </div>

          {/* Movie Information */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Movie Details
            </p>

            <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {movie.Title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <span>{movie.Year}</span>
              <span>•</span>
              <span>{movie.Runtime}</span>
              <span>•</span>
              <span>{movie.Genre}</span>
            </div>

            {/* IMDb Rating */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-yellow-400/20 bg-yellow-400/5 px-5 py-3">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  IMDb Rating
                </p>
                <p className="text-xl font-extrabold text-yellow-400">
                  {movie.imdbRating}
                  <span className="ml-1 text-xs font-medium text-slate-500">
                    / 10
                  </span>
                </p>
              </div>
            </div>

            {/* Plot */}
            <div className="mt-9">
              <h2 className="font-display text-lg font-bold text-white">
                Overview
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
                {movie.Plot}
              </p>
            </div>

            {/* Favorites Button */}
            <button
              onClick={() => toggleFavorite(movie)}
              className={`mt-9 rounded-xl px-7 py-4 text-sm font-bold transition-all duration-300 active:scale-95 ${
                isFavorite
                  ? "border border-blue-400/30 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20"
                  : "bg-linear-to-r from-[#0052D4] via-[#4364F7] to-[#6FB1FC] text-white shadow-lg shadow-blue-500/20 hover:-translate-y-1 hover:shadow-blue-500/40"
              }`}
            >
              {isFavorite ? "♥ Remove from Favorites" : "＋ Add to Favorites"}
            </button>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <h2 className="mb-8 font-display text-2xl font-bold text-white">
          Movie Information
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {[
            { label: "Director", value: movie.Director },
            { label: "Actors", value: movie.Actors },
            { label: "Box Office", value: movie.BoxOffice },
            { label: "Language", value: movie.Language },
            { label: "Country", value: movie.Country },
            { label: "Awards", value: movie.Awards },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:border-blue-500/30 hover:bg-surface-light"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-blue-400">
                {item.label}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {item.value && item.value !== "N/A" ? item.value : "Not available"}
              </p>
            </div>
          ))}

        </div>
      </section>
    </main>
  );
};

export default MovieDetails;
