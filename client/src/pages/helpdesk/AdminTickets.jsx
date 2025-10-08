import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/helpdesk", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTickets(res.data);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `http://localhost:5000/api/helpdesk/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchTickets(); // refresh after update
    } catch (err) {
      console.error("Error updating ticket:", err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  if (loading) return <p className="p-4">Loading tickets...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Helpdesk Tickets</h2>
      {tickets.length === 0 ? (
        <p>No tickets available</p>
      ) : (
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Subject</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Priority</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Created By</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td className="border px-4 py-2">{t.subject}</td>
                <td className="border px-4 py-2">{t.description}</td>
                <td className="border px-4 py-2">{t.priority}</td>
                <td className="border px-4 py-2">{t.status}</td>
                <td className="border px-4 py-2">
                  {t.createdBy?.name || "N/A"}
                </td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => updateStatus(t.id, "IN_PROGRESS")}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    In Progress
                  </button>
                  <button
                    onClick={() => updateStatus(t.id, "RESOLVED")}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Resolve
                  </button>
                  <button
                    onClick={() => updateStatus(t.id, "CLOSED")}
                    className="bg-gray-500 text-white px-2 py-1 rounded"
                  >
                    Close
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
