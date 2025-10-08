import { useState, useContext } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export default function NewsCreate(){
  const { user } = useContext(AuthContext);
  const nav = useNavigate();
  const [title,setTitle]=useState('');
  const [content,setContent]=useState('');

  const submit = async (e)=>{
    e.preventDefault();
    await api.post('/news',{ title, content });
    nav('/news');
  };

  if (!user || !['COMMS','ADMIN','LEADERSHIP'].includes(user.role)) return <p>Forbidden</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold">Create News</h1>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full border p-2" placeholder="Title" />
        <textarea value={content} onChange={e=>setContent(e.target.value)} className="w-full border p-2" rows={8} placeholder="Content" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Publish</button>
      </form>
    </div>
  );
}
