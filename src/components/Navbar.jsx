import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const linkClasses = ({ isActive }) =>
    `hover:text-brand-primary ${
      isActive ? "text-brand-primary font-semibold" : "text-gray-700"
    }`;

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <NavLink
          to="/"
          className="text-2xl font-semibold tracking-tight"
        >
          Sales<span className="text-brand-primary">Tracker</span>
        </NavLink>

        {/* NAV LINKS */}
        {user && (
          <div className="flex items-center gap-6 text-sm">

            {/* Calls */}
            <NavLink to="/calls" end className={linkClasses}>
              Calls
            </NavLink>

            <NavLink to="/calls/new" end className={linkClasses}>
              Add Call
            </NavLink>

            {/* Clients */}
            <NavLink to="/clients" end className={linkClasses}>
              Clients
            </NavLink>

            <NavLink to="/clients/new" end className={linkClasses}>
              Add Client
            </NavLink>

            {/* Admin Only */}
            {user.role === "admin" && (
              <>
                <span className="text-gray-400">|</span>

                <NavLink to="/admin/users" end className={linkClasses}>
                  Users
                </NavLink>

                <NavLink to="/admin/users/new" end className={linkClasses}>
                  Add User
                </NavLink>
              </>
            )}

            {/* User Name */}
            <span className="font-medium text-gray-600">
              {user.name}
            </span>

            {/* Logout */}
            <button
              onClick={logout}
              className="px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
