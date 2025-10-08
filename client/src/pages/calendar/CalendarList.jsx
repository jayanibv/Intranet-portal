import { useEffect, useMemo, useState, useContext } from "react";
import { Calendar as BigCalendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const locales = { "en-US": enUS };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

export default function CalendarList() {
  const { user } = useContext(AuthContext);
  const [rawEvents, setRawEvents] = useState([]);

  useEffect(() => {
    api.get("/calendar")
      .then((r) => setRawEvents(r.data))
      .catch(console.error);
  }, []);

  const events = useMemo(
    () =>
      rawEvents.map((e) => ({
        id: e.id,
        title: e.title,
        start: new Date(e.date),
        end: new Date(e.date),
        allDay: true,
        resource: e,
      })),
    [rawEvents]
  );

  return (
    <div className="p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">📅 Company Calendar</h1>
        {user?.role === "ADMIN" && (
          <Link
            to="/calendar/create"
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            + Create Event
          </Link>
        )}
      </header>

      <div style={{ height: 600 }}>
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          popup
          style={{ height: 600 }}
        />
      </div>
    </div>
  );
}
