
import React, { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const { favorites } = useContext(MovieContext);

  return (
    <main className="min-h-screen bg-background">

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">

        {/* Page Heading */}
        <div className="mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
            Your Personal Collection
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                My Favorites
              </h1>

              <p className="mt-3 text-sm text-slate-400">
                All your favorite movies, collected in one place.
              </p>
            </div>

            {favorites.length > 0 && (
              <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-300">
                ♥ {favorites.length} Movies
              </span>
            )}
          </div>
        </div>

        {/* Favorites Grid */}
        {favorites.length === 0 ? (
          <div className="flex min-h-100 flex-col items-center justify-center rounded-3xl border border-white/10 bg-surface px-6 py-12 text-center">

            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10 text-4xl text-blue-400">
              ♥
            </div>

            <h2 className="font-display text-2xl font-bold text-white">
              Your collection is empty
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
              You haven't added any movies to your favorites yet.
              Explore movies and save the ones you love!
            </p>

          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
            {favorites.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
              />
            ))}
          </div>
        )}

      </section>
    </main>
  );
};

export default Favorites;
