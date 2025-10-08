import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

/** ---- minimal JWT payload decode (no libs) ---- */
function decodeJwtPayload(token) {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/** ---- get current user + role from storage or token ---- */
function getCurrentUser() {
  const rawUser = localStorage.getItem("user");
  if (rawUser) {
    try {
      const u = JSON.parse(rawUser);
      if (u?.role) return { name: u.name || u.username || "", role: u.role };
    } catch {}
  }
  const storedRole = localStorage.getItem("role");
  const storedName = localStorage.getItem("name");
  if (storedRole) return { name: storedName || "", role: storedRole };

  const token = localStorage.getItem("token");
  if (token) {
    const payload = decodeJwtPayload(token);
    if (payload?.role) {
      return { name: payload.name || payload.email || "", role: payload.role };
    }
  }
  return { name: "", role: null };
}

const COMMON = [
  { label: "News & Announcements", to: "/news" },
  { label: "Blogs", to: "/blogs" },
  { label: "Calendar", to: "/calendar" },
  { label: "Policies", to: "/policies" },
  { label: "My Profile", to: "/profile" },
  { label: "Updates", to: "/updates" }
];

const BY_ROLE = {
  EMPLOYEE: [
    { label: "Apply Leave", to: "/leave/apply" },
    { label: "My Leave History", to: "/leave/history" },
    { label: "Helpdesk – Raise Ticket", to: "/helpdesk/new" },
    { label: "My Tickets", to: "/helpdesk/my" },
  ],
  HR: [
    { label: "Manage Policies", to: "/hr/policies" },
    { label: "Holiday Calendar", to: "/hr/holidays" },
    { label: "Onboarding", to: "/hr/onboarding" },
  ],
  IT: [
    { label: "Helpdesk Queue", to: "/it/tickets" },
    { label: "Assign/Resolve Tickets", to: "/it/assign" },
    { label: "System Status", to: "/it/status" },
  ],
  LEADERSHIP: [
    { label: "Director’s Talk", to: "/leadership/talk" },
    { label: "Company Surveys", to: "/leadership/surveys" },
    { label: "Engagement Analytics", to: "/reports/engagement" },
    { label: "Announcements (Exec)", to: "/leadership/announcements" },
  ],
  COMMS: [
    { label: "Publish News/Events", to: "/comms/news" },
    { label: "Moderate Blogs/Forums", to: "/comms/moderation" },
    { label: "Create Polls", to: "/comms/polls/new" },
    { label: "Content Library", to: "/comms/library" },
  ],
  ADMIN: [
    { label: "User Management", to: "/admin/users" },
    { label: "Approve Leave", to: "/leave/leave-approvals" },
    { label: "Helpdesk Admin", to: "/helpdesk/admin" },
  ],
};

function normalizeRole(role) {
  if (!role) return null;
  const r = String(role).toUpperCase();
  if (r === "USER") return "EMPLOYEE";
  return r;
}

export default function Dashboard() {
  const [{ name, role }, setUser] = useState(() => getCurrentUser());
  const normalizedRole = normalizeRole(role);

  useEffect(() => {
    const sync = () => setUser(getCurrentUser());
    window.addEventListener("storage", sync);
    const t = setTimeout(sync, 0);
    return () => {
      clearTimeout(t);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const features = useMemo(() => {
    if (!normalizedRole) return [];
    const roleFeatures = BY_ROLE[normalizedRole] || BY_ROLE.EMPLOYEE || [];
    return [...COMMON, ...roleFeatures];
  }, [normalizedRole]);

  if (!normalizedRole) {
    return (
      <div className="p-6 text-white shimmer-bg min-h-screen">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-2 text-gray-300">
          Loading your role… If this persists, ensure your login stores
          <code className="mx-1 px-1 py-0.5 bg-black/40 rounded">token</code> or
          <code className="mx-1 px-1 py-0.5 bg-black/40 rounded">user</code> (with <code>role</code>) in localStorage.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 shimmer-bg min-h-screen text-white">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome{ name ? `, ${name}` : "" }</h1>
          <p className="mt-1 text-gray-300">
            Role: <span className="font-semibold">{normalizedRole}</span>
          </p>
        </div>
      </header>

      <section className="mt-6">
        <h2 className="text-2xl font-semibold mb-3">Your Modules</h2>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Tile key={f.to} to={f.to} label={f.label} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Tile({ to, label }) {
  const content = (
    <div className="w-full h-full p-4 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 shadow-md hover:shadow-xl transition">
      <div className="text-lg font-semibold text-white">{label}</div>
      <div className="text-sm text-gray-400 mt-1">Open</div>
    </div>
  );
  return (
    <Link to={to} className="block">
      {content}
    </Link>
  );
}
