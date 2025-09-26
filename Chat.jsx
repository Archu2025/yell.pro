import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { authHeader } from '../auth'

export default function Chat(){
  const {projectId} = useParams();
  const [input,setInput]=useState(''); const [messages,setMessages]=useState([]);
  async function send(e){ e.preventDefault();
    const res = await axios.post('http://localhost:4000/api/chat/'+projectId, {message: input}, { headers: authHeader() });
    setMessages(prev=>[...prev, {role:'user', content:input}, {role:'assistant', content: res.data.assistant}]);
    setInput('');
  }
  return (<div>
    <div className="card"><h2>Chat</h2>
      <div style={{minHeight:200, background:'#071024', padding:12, borderRadius:8}}>
        {messages.map((m,i)=> <div key={i} style={{marginBottom:8}}><strong>{m.role}:</strong> {m.content}</div>)}
      </div>
      <form onSubmit={send}>
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Say something..." />
        <button>Send</button>
      </form>
    </div>
  </div>)
}
