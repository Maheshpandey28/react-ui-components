import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Todo from './pages/Todo'
import Github from './pages/Github'

function App() {
  return (
    <div className="app-root">
      <nav className="top-nav">
        <Link to="/">Home</Link>
        <Link to="/todo">To-Do</Link>
        <Link to="/github">GitHub</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/github" element={<Github />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
