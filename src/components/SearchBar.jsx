import React from "react";

const SearchBar = ({ input, setInput, handleSearch }) => {
  return (
    <div className="mx-auto flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-[#111a2e] p-2 shadow-2xl shadow-blue-950/30 transition-all duration-300 focus-within:border-blue-500/60 focus-within:shadow-blue-500/10">

      <span className="pl-3 text-xl text-blue-400">⌕</span>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        placeholder="Search movies, actors, titles..."
        className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500"
      />

      <button
        onClick={handleSearch}
        className="rounded-xl bg-surface from-[#0052D4] via-[#4364F7] to-[#6FB1FC] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/40 active:scale-95"
      >
        Search
      </button>

    </div>
  );
};

export default SearchBar;
