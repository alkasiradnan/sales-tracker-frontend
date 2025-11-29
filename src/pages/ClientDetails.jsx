import { useEffect, useState } from "react";
import { api } from "../api/apiClient";
import { useParams } from "react-router-dom";

export default function ClientDetails() {
  const { id } = useParams();
  const [client, setClient] = useState(null);

  useEffect(() => {
    api(`/clients/${id}`).then((res) => setClient(res.data));
  }, [id]);

  if (!client)
    return (
      <div className="text-gray-600">Loading client details...</div>
    );

  return (
    <div className="bg-white p-6 shadow rounded max-w-lg">
      <h2 className="text-2xl font-semibold mb-3">{client.client_name}</h2>

      <p><strong>Phone:</strong> {client.phone}</p>
      <p><strong>Status:</strong> {client.status}</p>
      <p className="mt-3"><strong>Notes:</strong></p>
      <p>{client.notes}</p>

      <p className="mt-4 text-sm text-gray-500">
        Created on {new Date(client.created_at).toLocaleString()}
      </p>
    </div>
  );
}
