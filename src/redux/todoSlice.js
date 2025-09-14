import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tasks: [
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build To-Do App' },
    { id: 3, text: 'Explore GitHub API' },
  ],
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const text = action.payload?.trim()
      if (!text) return
      const newTask = { id: Date.now(), text }
      state.tasks.unshift(newTask)
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload)
    }
  }
})

export const { addTask, deleteTask } = todoSlice.actions
export default todoSlice.reducer
