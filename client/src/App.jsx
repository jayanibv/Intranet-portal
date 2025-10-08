import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";
import NewsList from './pages/news/NewsList';
import NewsCreate from './pages/news/NewsCreate';
import LeaveApply from './pages/leave/LeaveApply';
import LeaveHistory from './pages/leave/LeaveHistory';
import CreateTicket from './pages/helpdesk/CreateTicket';
import MyTickets from './pages/helpdesk/MyTickets';
import AdminTickets from './pages/helpdesk/AdminTickets';
import UserList from './pages/admin/AdminUserManagement';
import BlogList from "./pages/blogs/BlogList";
import CalendarList from "./pages/calendar/CalendarList";
import CalendarCreate from "./pages/calendar/CalendarCreate";
import PolicyList from "./pages/policies/PolicyList";
import PolicyCreate from "./pages/policies/PolicyCreate";
import UpdateList from "./pages/updates/UpdateList";
import UpdateCreate from "./pages/updates/UpdateCreate";
import BlogCreate from "./pages/blogs/BlogCreate";
import UserManagement from "./pages/UserManagement";
import AdminLeaveApproval from "./pages/leave/AdminLeaveApproval";

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-60 min-h-screen">
        <Navbar />
        <div className="p-6">
          <Routes>
            {/* Auth / Base */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>} />

            {/* News */}
            <Route path="/news" element={<NewsList />} />
            <Route path="/news/create" element={<NewsCreate />} />

            {/* Leave */}
            <Route path="/leave/apply" element={<LeaveApply />} />
            <Route path="/leave/history" element={<LeaveHistory />} />
            <Route path="/leave/leave-approvals" element={<ProtectedRoute adminOnly><AdminLeaveApproval /></ProtectedRoute>} />

            {/* Helpdesk */}
            <Route path="/helpdesk/new" element={<CreateTicket />} />
            <Route path="/helpdesk/my" element={<MyTickets />} />
            <Route path="/helpdesk/admin" element={<AdminTickets />} />

            {/* Admin User Management */}
            <Route path="/admin/users" element={<UserList />} />

            {/* Blogs */}
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/blogs/create" element={<BlogCreate />} />

            {/* Calendar */}
            <Route path="/calendar" element={<CalendarList />} />
            <Route path="/calendar/create" element={<CalendarCreate />} />

            {/* Policies */}
            <Route path="/policies" element={<PolicyList />} />
            <Route path="/policies/create" element={<PolicyCreate />} />

            {/* Updates */}
            <Route path="/updates" element={<UpdateList />} />
            <Route path="/updates/create" element={<UpdateCreate />} />

            <Route path="/users/manage" element={<UserManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
