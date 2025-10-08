import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

export default function CalendarCreate() {
  const { user } = useContext(AuthContext);
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");        // HTML datetime-local string
  const [details, setDetails] = useState("");

  if (!user || user.role !== "ADMIN") return <p>Forbidden</p>;

  const submit = async (e) => {
    e.preventDefault();
    // Convert to ISO; backend safely does new Date(..) anyway
    const iso = date ? new Date(date).toISOString() : null;
    await api.post("/calendar", { title, date: iso ?? date, details });
    nav("/calendar");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Create Event</h1>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
          placeholder="Event title"
          required
        />
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full border p-2 rounded"
          rows={5}
          placeholder="Details (optional)"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Save Event
        </button>
      </form>
    </div>
  );
}
