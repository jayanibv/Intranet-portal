// src/pages/updates/UpdateList.jsx
import { useEffect, useState } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function UpdateList() {
  const { user } = useAuth();
  const [updates, setUpdates] = useState([]);
  const [newUpdate, setNewUpdate] = useState({ title: "", body: "" });

  // Fetch updates
  useEffect(() => {
    fetchUpdates();
  }, []);

  const fetchUpdates = async () => {
    try {
      const res = await api.get("/updates");
      setUpdates(res.data);
    } catch (err) {
      console.error("Failed to fetch updates:", err);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setNewUpdate({ ...newUpdate, [e.target.name]: e.target.value });
  };

  // Post new update
  const handlePostUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/updates", newUpdate, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setUpdates([res.data, ...updates]); // add to top
      setNewUpdate({ title: "", body: "" });
    } catch (err) {
      console.error("Failed to post update:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Updates</h1>

      {/* Form to post update */}
      {user && (
        <form
          onSubmit={handlePostUpdate}
          className="mb-6 p-4 bg-gray-100 rounded-lg"
        >
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={newUpdate.title}
            onChange={handleChange}
            className="w-full p-2 mb-2 border rounded"
            required
          />
          <textarea
            name="body"
            placeholder="Write an update..."
            value={newUpdate.body}
            onChange={handleChange}
            className="w-full p-2 mb-2 border rounded"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Post Update
          </button>
        </form>
      )}

      {/* List updates */}
      <div className="space-y-4">
        {updates.map((update) => (
          <div
            key={update.id}
            className={`p-4 rounded shadow ${
              update.author?.role === "ADMIN"
                ? "bg-yellow-100 border border-yellow-400"
                : "bg-white"
            }`}
          >
            <h2 className="font-semibold">{update.title}</h2>
            <p>{update.body}</p>
            <p className="text-sm text-gray-500">
              By: {update.author?.name || "Unknown"} on {new Date(update.createdAt).toLocaleString()}
            </p>
          </div>
        ))}

        {updates.length === 0 && (
          <p className="text-gray-500">No updates yet</p>
        )}
      </div>
    </div>
  );
}
