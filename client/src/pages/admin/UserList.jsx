import { useEffect, useState, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';

export default function UserList(){
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  useEffect(()=> {
    if (user?.role === 'ADMIN') api.get('/users/admin').then(r=>setUsers(r.data)).catch(console.error);
  }, [user]);
  if (user?.role !== 'ADMIN') return <p>Forbidden</p>;
  return (
    <div>
      <h1 className="text-2xl font-bold">User Management</h1>
      <div className="mt-4 space-y-2">
        {users.map(u => (
          <div key={u.id} className="p-3 bg-white border rounded flex justify-between">
            <div>
              <div className="font-semibold">{u.name || u.email}</div>
              <div className="text-sm text-gray-500">{u.email} • {u.role}</div>
            </div>
            <div className="space-x-2">
              {/* Add Edit/Delete actions */}
              <button className="px-3 py-1 border rounded">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
