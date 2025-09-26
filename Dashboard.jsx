import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { getToken, authHeader } from '../auth'
export default function Dashboard(){
  const [projects,setProjects]=useState([]);
  const [name,setName]=useState(''); const [desc,setDesc]=useState('');
  async function load(){
    try{
      const res = await axios.get('http://localhost:4000/api/projects', { headers: authHeader() });
      setProjects(res.data);
    }catch(err){ console.error(err); }
  }
  useEffect(()=>{ load(); },[]);
  async function create(e){ e.preventDefault();
    await axios.post('http://localhost:4000/api/projects', {name,description:desc}, { headers: authHeader() });
    setName(''); setDesc(''); load();
  }
  return (<div>
    <div className="card"><h2>Create Project</h2>
      <form onSubmit={create}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Project name"/>
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description"></textarea>
        <button>Create</button>
      </form>
    </div>
    <div className="card"><h2>Your Projects</h2>
      {projects.map(p=>(
        <div key={p._id} style={{marginBottom:8}}>
          <strong>{p.name}</strong> - {p.description} <a href={'/chat/'+p._id}>Open Chat</a>
        </div>
      ))}
    </div>
  </div>)
}
