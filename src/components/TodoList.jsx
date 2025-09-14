import React from 'react'

export default function TodoList({ tasks = [], onDelete }){
  if (!tasks.length) return <div className="muted">No tasks found.</div>

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div className="task-card" key={task.id}>
          <div className="task-text">{task.text}</div>
          <button className="btn-delete" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
