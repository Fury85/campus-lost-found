import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <div>
        <Link>Campus Lost & Found</Link>
      </div>
      <div>
        <NavLink
          to="/browse"
          className={({ isActive }) =>
            isActive ? "text-blue-600" : "text-gray-600"
          }
        >
          Browse
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
