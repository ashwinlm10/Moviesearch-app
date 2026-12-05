
import React, { useEffect, useState } from "react";
import { searchMovie } from "../services/omdb";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    searchMovie("titanic")
      .then((res) => {
        if (res.Response === "False") {
          setError(res.Error);
          setMovies([]);
          return;
        }

        setMovies(res.Search || []);
      })
      .catch((err) => {
        setError(err.message);
        setMovies([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    if (!input.trim()) {
      setError("Please enter a movie name to search.");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");

    searchMovie(input.trim())
      .then((res) => {
        if (res.Response === "False") {
          setError(res.Error);
          setMovies([]);
          return;
        }

        setMovies(res.Search || []);
      })
      .catch((err) => {
        setError(err.message);
        setMovies([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <main className="min-h-screen bg-[#080d1a]">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-[#101e3b] via-[#0b1428] to-[#080d1a]">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-500/15 blur-[120px]" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 py-20 text-center sm:py-24 lg:py-28">

          <span className="mb-6 rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            Your World of Movies
          </span>

          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            Discover Movies.
            <br />
            <span className="bg-gradient-to-r from-[#0052D4] via-[#4364F7] to-[#6FB1FC] bg-clip-text text-transparent">
              Experience Stories.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Explore thousands of movies, discover your next favorite,
            and build your own collection of unforgettable stories.
          </p>

          <div className="mt-10 w-full">
            <SearchBar
              input={input}
              setInput={setInput}
              handleSearch={handleSearch}
            />
          </div>

          <p className="mt-5 text-xs font-medium tracking-wide text-slate-500">
            FIND YOUR NEXT FAVORITE MOVIE
          </p>

        </div>
      </section>

      {/* Movie Collection */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">

        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">
              Explore Collection
            </p>

            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Discover Movies
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Find something amazing to watch today.
            </p>
          </div>

          {!loading && !error && movies.length > 0 && (
            <span className="rounded-full border border-white/10 bg-[#111a2e] px-4 py-2 text-xs font-semibold text-slate-400">
              {movies.length} Movies Found
            </span>
          )}
        </div>

        {/* Loader */}
        {loading && (
          <div className="flex min-h-52 items-center justify-center">
            <Loader />
          </div>
        )}

        {/* Error Message */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-6 py-12 text-center">
            <p className="text-lg font-semibold text-red-400">
              Oops! Something went wrong.
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {error}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && movies.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#111a2e] px-6 py-16 text-center">
            <p className="text-4xl">🎬</p>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              No Movies Found
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Try searching with another movie title.
            </p>
          </div>
        )}

        {/* Movie Grid */}
        {!loading && !error && movies.length > 0 && (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
            {movies.map((movie) => (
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

export default Home;
