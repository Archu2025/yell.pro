import React, {useState} from 'react'
import axios from 'axios'
import { setToken } from '../auth'
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await axios.post('http://localhost:4000/api/auth/login', {email,password});
    setToken(res.data.token);
    alert('Logged in');
  }
  return (<div className="card"><h2>Login</h2>
    <form onSubmit={submit}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/ >
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password"/ >
      <button type="submit">Login</button>
    </form>
  </div>)
}
