// src/pages/helpdesk/MyTickets.jsx
import { useEffect, useState } from "react";
import api from "../../api";

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await api.get("/helpdesk/mine");
        setTickets(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "❌ Failed to fetch tickets");
        console.error("Fetch tickets error:", err);
      }
    };
    fetchTickets();
  }, []);

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center">My Tickets</h2>

      {error && <p className="text-red-600 mb-2">{error}</p>}

      {tickets.length === 0 ? (
        <p className="text-gray-500 text-center">No tickets found.</p>
      ) : (
        <ul className="space-y-4">
          {tickets.map((ticket) => (
            <li
              key={ticket.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">{ticket.subject}</h3>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    ticket.status === "OPEN"
                      ? "bg-yellow-100 text-yellow-700"
                      : ticket.status === "IN_PROGRESS"
                      ? "bg-blue-100 text-blue-700"
                      : ticket.status === "RESOLVED"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {ticket.status}
                </span>
              </div>
              <p className="text-gray-700 mt-2">{ticket.description}</p>
              <div className="flex justify-between mt-2 text-sm text-gray-500">
                <span>Priority: {ticket.priority}</span>
                <span>
                  Created: {new Date(ticket.createdAt).toLocaleString()}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
