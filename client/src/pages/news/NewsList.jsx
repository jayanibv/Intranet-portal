import { useEffect, useState, useContext } from 'react';
import api from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function NewsList() {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(()=> {
    api.get('/news').then(r => setPosts(r.data)).catch(console.error);
  }, []);

  return (
    <div>
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">News & Announcements</h1>
        {(user?.role === 'COMMS' || user?.role === 'ADMIN' || user?.role === 'LEADERSHIP') && (
          <Link to="/news/create" className="bg-blue-600 text-white px-3 py-1 rounded">Create</Link>
        )}
      </header>

      <div className="mt-4 space-y-4">
        {posts.map(p => (
          <article key={p.id} className="p-4 bg-white border rounded">
            <div className="flex justify-between items-start">
              <h2 className="font-semibold">{p.title}</h2>
              <span className="text-sm text-gray-500">{new Date(p.publishedAt).toLocaleString()}</span>
            </div>
            <p className="mt-2 text-gray-700">{p.content.slice(0, 300)}{p.content.length>300 && '...'}</p>
            <div className="mt-2 text-sm text-gray-500">Author: {p.author?.name || p.author?.email}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
