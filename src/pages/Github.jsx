import React, { useState } from 'react'
import axios from 'axios'
import UserCard from '../components/UserCard'

export default function Github(){
  const [username, setUsername] = useState('')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(){
    setError('')
    setUser(null)

    const name = username.trim()
    if (!name) {
      setError('Please enter a username')
      return
    }

    setLoading(true)
    try{
      const res = await axios.get(`https://api.github.com/users/${encodeURIComponent(name)}`)
      setUser(res.data)
    }catch(err){
      if (err.response && err.response.status === 404){
        setError('User not found')
      }else{
        setError('Something went wrong. Try again.')
      }
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="github-page">
      <h2>GitHub User Search</h2>

      <div className="github-search">
        <input
          placeholder="Enter GitHub username (e.g. facebook)"
          value={username}
          onChange={e => setUsername(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {user && <UserCard user={user} />}
    </div>
  )
}
