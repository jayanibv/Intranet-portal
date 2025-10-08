import { useEffect, useState } from "react";
import api from "../../services/api";

export default function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    api.get("/leaves")
      .then((res) => setLeaves(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Leave History</h1>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Type</th>
            <th className="border p-2">Start</th>
            <th className="border p-2">End</th>
            <th className="border p-2">Reason</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td className="border p-2">{leave.type}</td>
              <td className="border p-2">
                {new Date(leave.startDate).toLocaleDateString()}
              </td>
              <td className="border p-2">
                {new Date(leave.endDate).toLocaleDateString()}
              </td>
              <td className="border p-2">{leave.reason || "-"}</td>
              <td className="border p-2">{leave.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
