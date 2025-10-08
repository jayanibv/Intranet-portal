import { useEffect, useState, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function PolicyList() {
  const [policies, setPolicies] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get('/policies')
      .then((r) => setPolicies(r.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Company Policies</h1>
        {user?.role === 'ADMIN' && (
          <Link
            to="/policies/create"
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Create
          </Link>
        )}
      </header>

      <div className="mt-4 space-y-4">
        {policies.map((p) => (
          <article key={p.id} className="p-4 bg-white border rounded">
            <div className="flex justify-between items-start">
              <h2 className="font-semibold">{p.title}</h2>
            </div>
            <p className="mt-2 text-gray-700">{p.content}</p>
            
          </article>
        ))}
      </div>
    </div>
  );
}
