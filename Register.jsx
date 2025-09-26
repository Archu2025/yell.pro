import React, {useState} from 'react'
import axios from 'axios'
import { setToken } from '../auth'
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await axios.post('http://localhost:4000/api/auth/register', {name,email,password});
    setToken(res.data.token);
    alert('Registered and logged in');
  }
  return (<div className="card"><h2>Register</h2>
    <form onSubmit={submit}>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/ >
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/ >
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password"/ >
      <button type="submit">Register</button>
    </form>
  </div>)
}
