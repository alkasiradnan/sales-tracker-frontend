import { useState } from "react";
import { api } from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function AddClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("new");
  const [notes, setNotes] = useState("");

  const navigate = useNavigate();

  const save = async (e) => {
    e.preventDefault();

    await api("/clients", {
      method: "POST",
      body: {
        name,
        phone,
        status,
        notes
      }
    });

    navigate("/clients");
  };

  return (
    <Card className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Add Client</h2>

      <form onSubmit={save} className="space-y-4">

        {/* CLIENT NAME */}
        <div>
          <label className="text-sm text-gray-700 font-medium mb-1 block">
            Client Name
          </label>
          <input
            type="text"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Enter client name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* PHONE */}
        <div>
          <label className="text-sm text-gray-700 font-medium mb-1 block">
            Phone Number
          </label>
          <input
            type="tel"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* STATUS */}
        <div>
          <label className="text-sm text-gray-700 font-medium mb-1 block">
            Status
          </label>
          <select
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="new">New</option>
            <option value="interested">Interested</option>
            <option value="not_interested">Not Interested</option>
            <option value="warm">Warm</option>
            <option value="hot">Hot</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {/* NOTES */}
        <div>
          <label className="text-sm text-gray-700 font-medium mb-1 block">
            Notes
          </label>
          <textarea
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder="Additional notes…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* SAVE BUTTON */}
        <div className="pt-2">
          <Button type="submit" className="w-full py-3">
            Save Client
          </Button>
        </div>
      </form>
    </Card>
  );
}
