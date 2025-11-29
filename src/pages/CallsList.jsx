import { useEffect, useState } from "react";
import { api } from "../api/apiClient";

export default function CallsList() {
  const [calls, setCalls] = useState([]);

  useEffect(() => {
    api("/calls/me").then((res) => setCalls(res.data || []));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">My Calls</h1>

      <div className="bg-white shadow rounded p-4">
        {calls.length === 0 && <div>No calls yet.</div>}

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2">Client</th>
              <th>Call Status</th>
              <th>Outcome</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {calls.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="py-2">{c.client_name || "N/A"}</td>
                <td>{c.call_status}</td>
                <td>{c.outcome}</td>
                <td>{new Date(c.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
