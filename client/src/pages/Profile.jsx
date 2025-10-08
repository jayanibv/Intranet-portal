import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>
      
      {user ? (
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 flex items-center justify-center bg-blue-600 text-white rounded-full text-xl font-bold">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {user.email.split("@")[0]}
              </h2>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600 font-medium">Email</span>
              <span className="text-gray-800">{user.email}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600 font-medium">Role</span>
              <span className="text-blue-600 font-semibold">{user.role}</span>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-gray-500 text-lg">No profile data available.</p>
      )}
    </div>
  );
}
