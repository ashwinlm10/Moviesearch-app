
import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-blue-500/15 text-blue-400"
        : "text-slate-300 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#0052D4] via-[#4364F7] to-[#6FB1FC] shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:scale-110">
            <span className="text-xl">🎬</span>
          </div>

          <span className="font-display text-2xl font-bold tracking-tight text-white">
            Movie<span className="text-blue-400">Hub</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/favorites" className={navLinkClass}>
            <span className="flex items-center gap-2">
              <span>♥</span>
              Favorites
            </span>
          </NavLink>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
