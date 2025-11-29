import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex bg-gray-100 dark:bg-gray-800 min-h-screen">

      {/* Sidebar */}
      <Sidebar open={open} toggle={() => setOpen(!open)} />

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">

        {/* Topbar */}
        <Topbar toggleSidebar={() => setOpen(!open)} />

        {/* Page Body */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
