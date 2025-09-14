import React from 'react'

export default function UserCard({ user }){
  if (!user) return null

  return (
    <div className="user-card">
      <img className="avatar" src={user.avatar_url} alt="avatar" />
      <div className="user-meta">
        <div style={{ fontWeight:700 }}>{user.name || user.login}</div>
        {user.bio && <div className="muted">{user.bio}</div>}
        <div className="muted">{user.location || '—'}</div>
        <div>
          <strong>{user.followers}</strong> followers • <strong>{user.public_repos}</strong> repos
        </div>
        <a href={user.html_url} target="_blank" rel="noreferrer">View on GitHub</a>
      </div>
    </div>
  )
}
