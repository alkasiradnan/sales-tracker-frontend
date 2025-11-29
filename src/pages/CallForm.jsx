import { useState, useEffect } from "react";
import { api } from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Modal from "../components/ui/Modal";
import AddClientQuickForm from "../components/AddClientQuickForm";
import ClientHistory from "../components/ClientHistory";

export default function CallForm() {
  const [clients, setClients] = useState([]);
  const [clientId, setClientId] = useState("");
  const [clientDetails, setClientDetails] = useState(null);
  const [history, setHistory] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);

  const [callStatus, setCallStatus] = useState("connected");
  const [outcome, setOutcome] = useState("interested");
  const [notes, setNotes] = useState("");
  const [nextFollowUp, setNextFollowUp] = useState("");

  // FETCH CLIENT LIST
  const loadClients = async () => {
    const res = await api("/clients");
    setClients(res.data || []);
  };

  useEffect(() => {
    loadClients();
  }, []);

  // WHEN CLIENT SELECTED → fetch details + history
  useEffect(() => {
    if (!clientId) {
      setClientDetails(null);
      setHistory([]);
      return;
    }
    api(`/clients/${clientId}`).then((res) => {
      console.log(res);
      setClientDetails(res.client);
      setHistory(res.history || []);
    });
  }, [clientId]);

  const navigate = useNavigate();

  const save = async (e) => {
    e.preventDefault();

    if (!clientId) return alert("Select a client first");
    if (callStatus === "follow_up" && !nextFollowUp) {
      alert("Please select the next follow-up date");
      return;
    }

    await api("/calls", {
      method: "POST",
      body: {
        // client: { name: clientName, phone },
        client_id: clientId,
        call_status: callStatus,
        outcome,
        notes,
        next_follow_up_date: nextFollowUp || null,
      },
    });

    // navigate("/calls");
    alert("Call added successfully!");
  };

  return (
    <>
      {/* QUICK ADD CLIENT MODAL */}
      <Modal
        open={modalOpen}
        title="Add New Client"
        onClose={() => setModalOpen(false)}
      >
        <AddClientQuickForm
          onSuccess={(client) => {
            setModalOpen(false);
            loadClients();
            setClientId(client.id);
          }}
        />
      </Modal>

      {/* MAIN FORM */}
      <Card className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold mb-4">Add Call</h2>

          <Button className="bg-green-600" onClick={() => setModalOpen(true)}>
            + New Client
          </Button>
        </div>

        <form onSubmit={save}>
          {/* CLIENT DROPDOWN */}
          <Select
            label="Select Client"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
          >
            <option value="">-- Select Client --</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.client_name} ({c.phone})
              </option>
            ))}
          </Select>

          {/* AUTO POPULATED CLIENT DETAILS */}
          {clientDetails && (
            <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg mb-4">
              <div className="text-sm">
                📞 <b>{clientDetails.phone}</b>
              </div>
              <div className="text-sm">✉️ {clientDetails.email}</div>
            </div>
          )}

          {/* CALL HISTORY */}
          {history.length > 0 && (
            <div className="mb-4">
              <h3 className="font-medium mb-2">Recent Call History</h3>
              <ClientHistory history={history} />
            </div>
          )}

          {/* CALL INPUTS */}
          <Select
            label="Call Status"
            value={callStatus}
            onChange={(e) => setCallStatus(e.target.value)}
          >
            <option value="connected">Connected</option>
            <option value="not_connected">Not Connected</option>
            <option value="follow_up">Follow Up</option>
          </Select>
          {callStatus === "follow_up" && (
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700">
                Next Follow-Up Date
              </label>
              <input
                type="date"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={nextFollowUp}
                onChange={(e) => setNextFollowUp(e.target.value)}
              />
            </div>
          )}
          <Select
            label="Outcome"
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
          >
            <option value="interested">Interested</option>
            <option value="not_interested">Not Interested</option>
            <option value="converted">Converted</option>
            <option value="no_answer">No Answer</option>
          </Select>

          <textarea
            className="w-full p-3 border rounded-lg mb-4"
            rows="3"
            placeholder="Notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>

          <Button type="submit" disabled={!clientId} className="w-full py-3">
            Save Call
          </Button>
        </form>
      </Card>
    </>
  );
}
