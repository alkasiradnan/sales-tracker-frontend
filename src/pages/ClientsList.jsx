import { useEffect, useState } from "react";
import { api } from "../api/apiClient";
import { Link } from "react-router-dom";

export default function ClientsList() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    api("/clients/me").then((res) => setClients(res.data || []));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">My Clients</h1>

      <div className="bg-white p-4 shadow rounded">
        {clients.length === 0 && <div>No clients found.</div>}

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2">Client Name</th>
              <th>Status</th>
              <th>Phone</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="py-2">{c.client_name}</td>
                <td>{c.status}</td>
                <td>{c.phone}</td>
                <td>
                  <Link
                    to={`/clients/${c.id}`}
                    className="text-blue-600 underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
