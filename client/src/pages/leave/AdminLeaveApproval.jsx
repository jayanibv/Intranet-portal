import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminLeaveApproval() {
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState("");

  const fetchLeaves = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/leaves/admin/pending", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeaves(res.data);
    } catch (err) {
      console.error("Error fetching leaves:", err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `http://localhost:5000/api/leaves/admin/${id}/status`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage(res.data.message);
      fetchLeaves(); // refresh list
    } catch (err) {
      setMessage(err.response?.data?.error || "Error updating leave status.");
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Pending Leave Approvals</h1>

      {message && <p className="mb-4 text-green-600">{message}</p>}

      {leaves.length === 0 ? (
        <p>No pending leave requests</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Employee</th>
              <th className="border p-2">Type</th>
              <th className="border p-2">Dates</th>
              <th className="border p-2">Reason</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td className="border p-2">
                  {leave.user.name} ({leave.user.email})
                </td>
                <td className="border p-2">{leave.type}</td>
                <td className="border p-2">
                  {new Date(leave.startDate).toLocaleDateString()} -{" "}
                  {new Date(leave.endDate).toLocaleDateString()}
                </td>
                <td className="border p-2">{leave.reason || "-"}</td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => updateStatus(leave.id, "APPROVED")}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(leave.id, "REJECTED")}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Reject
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
