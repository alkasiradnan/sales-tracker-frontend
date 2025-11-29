import { createBrowserRouter } from "react-router-dom";

// wrappers
import ProtectedRoute from "../auth/ProtectedRoute";
import AdminRoute from "../auth/AdminRoute";

// layout
import App from "../App";

// auth pages
import Login from "../pages/Login";

// sales pages
import Dashboard from "../pages/Dashboard";
import CallsList from "../pages/CallsList";
import CallForm from "../pages/CallForm";

// client pages
import ClientsList from "../pages/ClientsList";
import AddClient from "../pages/AddClient";
import ClientDetails from "../pages/ClientDetails";

// admin pages
import AdminUsersList from "../pages/admin/AdminUsersList";
import AdminAddUser from "../pages/admin/AdminAddUser";
import AdminEditUser from "../pages/admin/AdminEditUser";

import Settings from "../pages/Settings";
import ManagerRoute from "../auth/ManagerRoute";
import ManagerDashboard from "../pages/ManagerDashboard";
import CalendarView from "../pages/CalendarView";

export const router = createBrowserRouter([
  // PROTECTED APP WRAPPER
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <Dashboard /> },

      // Calls
      { path: "/calls", element: <CallsList /> },
      { path: "/calls/new", element: <CallForm /> },

      // Clients
      { path: "/clients", element: <ClientsList /> },
      { path: "/clients/new", element: <AddClient /> },
      { path: "/clients/:id", element: <ClientDetails /> },
      { path: "calendar", element: <CalendarView /> },

      // Admin
      {
        path: "/admin/users",
        element: (
          <AdminRoute>
            <AdminUsersList />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/users/new",
        element: (
          <AdminRoute>
            <AdminAddUser />
          </AdminRoute>
        ),
      },
      {
        path: "/admin/users/:id",
        element: (
          <AdminRoute>
            <AdminEditUser />
          </AdminRoute>
        ),
      },
      // Settings
      { path: "settings", element: <Settings /> },

      {
        path: "manager",
        element: (
          <ManagerRoute>
            <ManagerDashboard />
          </ManagerRoute>
        ),
      },
    ],
  },

  // LOGIN PAGE
  { path: "/login", element: <Login /> },

  // FALLBACK NOT FOUND

  { path: "*", element: <div>Not found</div> },
]);
