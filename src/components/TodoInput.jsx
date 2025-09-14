import React, { useState } from 'react'

export default function TodoInput({ onSave }) {
  const [text, setText] = useState('')

  function handleSave(){
    if (!text.trim()) return
    onSave(text)
    setText('')
  }

  return (
    <div className="todo-input">
      <input
        placeholder="Enter task..."
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSave()}
      />
      <button onClick={handleSave}>Save Task</button>
    </div>
  )
}
