import { useEffect, useState } from "react";
import { api } from "../../api/apiClient";
import { Link } from "react-router-dom";

export default function AdminUsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">All Users</h1>

      <div className="bg-white p-4 shadow rounded">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="py-2">{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.is_active ? "Active" : "Inactive"}</td>
                <td>
                  <Link
                    to={`/admin/users/${u.id}`}
                    className="text-blue-600 underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && <p>No users found.</p>}
      </div>
    </div>
  );
}
