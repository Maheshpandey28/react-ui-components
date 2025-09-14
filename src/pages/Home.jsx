import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home(){
  const navigate = useNavigate()

  return (
    <div className="home-ctn">
      <h1>Frontend Developer Assignment</h1>
      <p className="muted">React + Redux Toolkit + React Router</p>

      <div style={{ marginTop:20 }}>
        <button onClick={() => navigate('/todo')}>To-Do</button>
        <button onClick={() => navigate('/github')} style={{ marginLeft:8 }}>GitHub</button>
      </div>

      <p style={{ marginTop:28 }} className="muted">Deadline: September 17, 2025</p>
    </div>
  )
}
