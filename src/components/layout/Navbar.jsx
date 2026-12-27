import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `text-sm font-bold pb-1 border-b-2 transition-colors ${
    isActive
      ? "text-blue-600 border-blue-600"
      : "text-gray-600 border-transparent hover:text-blue-600"
  }`;

const Navbar = () => {
  return (
    <nav className="w-full h-20 sticky top-0 z-50 flex items-center justify-between px-6 bg-white border-b border-gray-200">
      {/* Logo */}
      <Link to="/" className="h-full flex items-center py-2">
        <img
          src="/campus-lost-found-logo.png"
          alt="Campus Lost & Found logo"
          className="h-full object-contain"
        />
      </Link>

      {/* Main links */}
      <div className="flex items-center gap-8">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/browse" className={linkClass}>
          Browse Items
        </NavLink>
        <NavLink to="/report" className={linkClass}>
          Report Item
        </NavLink>
      </div>

      {/* Auth buttons */}
      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="text-sm font-medium text-gray-700 border border-gray-300 rounded-lg px-5 py-2 hover:bg-gray-50"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="text-sm font-medium text-white bg-primary rounded-lg px-5 py-2 hover:opacity-90"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
