import React, { useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import TodoInput from '../components/TodoInput'
import TodoList from '../components/TodoList'
import { addTask, deleteTask } from '../redux/todoSlice'

export default function Todo(){
  const dispatch = useDispatch()
  const tasks = useSelector(state => state.todos.tasks || [])
  const [query, setQuery] = useState('')

  function handleSave(text){
    dispatch(addTask(text))
  }

  function handleDelete(id){
    dispatch(deleteTask(id))
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return tasks
    return tasks.filter(t => t.text.toLowerCase().includes(q))
  }, [tasks, query])

  return (
    <div className="todo-page">
      <h2>To-Do App</h2>

      <TodoInput onSave={handleSave} />

      <div className="search-bar">
        <input placeholder="Search tasks..." value={query} onChange={e => setQuery(e.target.value)} />
      </div>

      <TodoList tasks={filtered} onDelete={handleDelete} />
    </div>
  )
}
