import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-56 bg-gradient-to-b from-gray-900 via-purple-900 to-indigo-900 text-white h-screen flex flex-col justify-between p-6 fixed">
      {/* Top Section */}
      <div>
        {/* Company Name + Tagline */}
        <div className="mb-8">
          <h1 className="text-xl font-bold text-white">Intranet Portal</h1>
          <p className="text-sm text-gray-300">Connect. Collaborate. Grow.</p>
        </div>

        
        {/* Motivational Quote */}
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 mb-6 shadow text-sm">
          <p className="italic text-gray-200">
            "Coming together is a beginning, staying together is progress, and
            working together is success."
          </p>
        </div>

        {/* Navigation Links */}
        <nav>
          <h2 className="text-lg font-bold mb-3">Menu</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                to="/"
                className="block px-3 py-2 rounded hover:bg-white/20 transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard"
                className="block px-3 py-2 rounded hover:bg-white/20 transition"
              >
                Dashboard
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Bottom Contact Info */}
      <div className="mt-8 text-xs text-gray-200 space-y-2 border-t border-white/20 pt-4">
        <div className="flex items-center space-x-2">
          <Phone size={14} /> <span>+91 98765 43210</span>
        </div>
        <div className="flex items-center space-x-2">
          <Mail size={14} /> <span>support@company.com</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin size={14} /> <span>Chennai, India</span>
        </div>
      </div>
    </aside>
  );
}
