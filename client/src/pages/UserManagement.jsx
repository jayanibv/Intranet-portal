import React, { useEffect, useState } from "react";
import axios from "axios";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
    department: "",
    title: ""
  });
  const [editingUser, setEditingUser] = useState(null);

  // fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("/api/users/admin");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // create new user
  const handleAddUser = async () => {
    try {
      await axios.post("/api/users/admin", newUser);
      setNewUser({ name: "", email: "", password: "", role: "USER", department: "", title: "" });
      fetchUsers();
    } catch (err) {
      console.error("Error adding user:", err);
    }
  };

  // delete user
  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/users/admin/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  // update user
  const handleUpdate = async (id) => {
    try {
      await axios.put(`/api/users/admin/${id}`, editingUser);
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      console.error("Error updating user:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">User Management</h1>

      {/* Add new user form */}
      <div className="mb-6 border p-4 rounded">
        <h2 className="text-lg font-semibold mb-2">Add New User</h2>
        <input
          type="text"
          placeholder="Name"
          className="border p-2 mr-2"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 mr-2"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Password"
          className="border p-2 mr-2"
          value={newUser.password}
          onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
        />
        <input
          type="text"
          placeholder="Department"
          className="border p-2 mr-2"
          value={newUser.department}
          onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
        />
        <input
          type="text"
          placeholder="Title"
          className="border p-2 mr-2"
          value={newUser.title}
          onChange={(e) => setNewUser({ ...newUser, title: e.target.value })}
        />
        <select
          className="border p-2 mr-2"
          value={newUser.role}
          onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={handleAddUser}
        >
          Add User
        </button>
      </div>

      {/* Users table */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="border p-2">
                {editingUser?.id === u.id ? (
                  <input
                    value={editingUser.name}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, name: e.target.value })
                    }
                  />
                ) : (
                  u.name
                )}
              </td>
              <td className="border p-2">{u.email}</td>
              <td className="border p-2">
                {editingUser?.id === u.id ? (
                  <select
                    value={editingUser.role}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, role: e.target.value })
                    }
                  >
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                ) : (
                  u.role
                )}
              </td>
              <td className="border p-2">
                {editingUser?.id === u.id ? (
                  <input
                    value={editingUser.department}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, department: e.target.value })
                    }
                  />
                ) : (
                  u.department
                )}
              </td>
              <td className="border p-2">
                {editingUser?.id === u.id ? (
                  <input
                    value={editingUser.title}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, title: e.target.value })
                    }
                  />
                ) : (
                  u.title
                )}
              </td>
              <td className="border p-2">
                {editingUser?.id === u.id ? (
                  <>
                    <button
                      className="bg-blue-600 text-white px-3 py-1 mr-2 rounded"
                      onClick={() => handleUpdate(u.id)}
                    >
                      Save
                    </button>
                    <button
                      className="bg-gray-400 text-white px-3 py-1 rounded"
                      onClick={() => setEditingUser(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="bg-yellow-500 text-white px-3 py-1 mr-2 rounded"
                      onClick={() => setEditingUser(u)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-600 text-white px-3 py-1 rounded"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;
