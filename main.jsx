import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './views/Login'
import Register from './views/Register'
import Dashboard from './views/Dashboard'
import Chat from './views/Chat'
import './styles.css'

function App(){
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <Link to='/'>Home</Link> | <Link to='/login'>Login</Link> | <Link to='/register'>Register</Link>
        </nav>
        <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/chat/:projectId' element={<Chat/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App/>)
