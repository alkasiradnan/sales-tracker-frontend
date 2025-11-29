import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import {
  Home,
  Phone,
  PlusCircle,
  Users,
  UserPlus,
  UserCircle,
  Contact,
} from "lucide-react";

export default function Sidebar({ open, toggle }) {
  const { user } = useContext(AuthContext);

  const linkClass =
    "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-100 dark:hover:bg-gray-700 transition";

  const activeClass = "bg-blue-600 text-white hover:bg-blue-700";

  return (
    <aside
    //   className={`
    //   fixed top-0 left-0 h-screen w-64 bg-white dark:bg-gray-900 
    //   border-r dark:border-gray-700 shadow-sm z-50 
    //   transform transition-transform duration-300
    //   ${open ? "translate-x-0" : "-translate-x-full"}
    //   lg:translate-x-0
    // `}
     className={`bg-white dark:bg-gray-900 w-64 h-screen fixed top-0 left-0 shadow-xl
      border-r dark:border-gray-800 transition-transform duration-300 
      ${open ? "translate-x-0" : "-translate-x-64"} lg:translate-x-0`}
    >
      <div className="p-4 text-2xl font-bold border-b dark:border-gray-700 text-gray-800 dark:text-white">
        Sales<span className="text-blue-600">Tracker</span>
      </div>

      <nav className="p-4 space-y-2 text-gray-700 dark:text-gray-200">
        <NavLink
          to="/"
          className={({ isActive }) =>
            linkClass + (isActive ? " " + activeClass : "")
          }
        >
          <Home size={18} /> Dashboard
        </NavLink>

        {/* Calls */}
        <NavLink
          to="/calls"
          className={({ isActive }) =>
            linkClass + (isActive ? " " + activeClass : "")
          }
        >
          <Phone size={18} /> Calls
        </NavLink>

        <NavLink
          to="/calls/new"
          className={({ isActive }) =>
            linkClass + (isActive ? " " + activeClass : "")
          }
        >
          <PlusCircle size={18} /> Add Call
        </NavLink>

        {/* Clients */}
        <NavLink
          to="/clients"
          className={({ isActive }) =>
            linkClass + (isActive ? " " + activeClass : "")
          }
        >
          <Contact size={18} /> Clients
        </NavLink>

        <NavLink
          to="/clients/new"
          className={({ isActive }) =>
            linkClass + (isActive ? " " + activeClass : "")
          }
        >
          <UserPlus size={18} /> Add Client
        </NavLink>
        <NavLink
          to="calendar"
          className={({ isActive }) =>
            linkClass + (isActive ? " " + activeClass : "")
          }
        >
          🗓 Calendar
        </NavLink>

        {/* ADMIN SECTION */}
        {user?.role === "admin" && (
          <>
            <div className="text-xs text-gray-500 dark:text-gray-400 pt-4">
              ADMIN PANEL
            </div>

            <NavLink
              to="/admin/users"
              className={({ isActive }) =>
                linkClass + (isActive ? " " + activeClass : "")
              }
            >
              <Users size={18} /> Users
            </NavLink>

            <NavLink
              to="/admin/users/new"
              className={({ isActive }) =>
                linkClass + (isActive ? " " + activeClass : "")
              }
            >
              <UserCircle size={18} /> Add User
            </NavLink>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                linkClass + (isActive ? " " + activeClass : "")
              }
            >
              <UserCircle size={18} /> Settings
            </NavLink>
          </>
        )}

        {(user?.role === "manager" || user?.role === "admin") && (
          <NavLink
            to="manager"
            className={({ isActive }) =>
              linkClass + (isActive ? " " + activeClass : "")
            }
          >
            <Users size={18} /> Team
          </NavLink>
        )}
      </nav>
    </aside>
  );
}
