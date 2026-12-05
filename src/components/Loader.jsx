
import React from "react";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-16">

      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />

        <span className="text-2xl">🎬</span>
      </div>

      <div className="text-center">
        <h2 className="font-display text-lg font-bold text-white">
          Finding Movies
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Preparing something amazing for you...
        </p>
      </div>

    </div>
  );
};

export default Loader;
