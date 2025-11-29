import { useContext } from "react";
import { ThemeContext } from "../auth/ThemeProvider";
import { AuthContext } from "../auth/AuthProvider";
import { Sun, Moon, LogOut, Menu } from "lucide-react";

export default function Topbar({ toggleSidebar }) {
  const { dark, setDark } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 shadow-sm px-6 py-3 flex items-center justify-between">

      {/* Mobile Toggle Button */}
      <button className="lg:hidden p-2 rounded bg-gray-200 dark:bg-gray-700" onClick={toggleSidebar}>
        <Menu size={22} />
      </button>

      <div className="font-medium text-gray-700 dark:text-gray-300">
        Welcome, {user?.name}
      </div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          className="p-2 rounded bg-gray-200 dark:bg-gray-700"
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="p-2 rounded bg-red-500 text-white hover:bg-red-600"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
