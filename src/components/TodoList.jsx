import { useEffect, useState } from 'react'
import TodoItem from './TodoItem.jsx'
import { loadTasks, saveTasks } from '../storage.js'

const FILTERS = {
  all: () => true,
  active: (t) => !t.done,
  done: (t) => t.done,
}

export default function TodoList({ user }) {
  const [tasks, setTasks] = useState(() => loadTasks(user))
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  // Save every change for this user.
  useEffect(() => {
    saveTasks(user, tasks)
  }, [user, tasks])

  function addTask(e) {
    e.preventDefault()
    const title = text.trim()
    if (!title) return
    const task = { id: Date.now(), title, done: false, created: new Date().toISOString() }
    setTasks([task, ...tasks])
    setText('')
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  function editTask(id, title) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)))
  }

  function clearDone() {
    setTasks(tasks.filter((t) => !t.done))
  }

  const visible = tasks.filter(FILTERS[filter])
  const left = tasks.filter((t) => !t.done).length

  return (
    <section>
      <form className="add" onSubmit={addTask}>
        <input
          placeholder="What do you need to do?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {Object.keys(FILTERS).map((f) => (
          <button
            key={f}
            className={filter === f ? 'chip active' : 'chip'}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">
          {tasks.length === 0 ? 'No tasks yet. Add one above.' : 'Nothing here.'}
        </p>
      ) : (
        <ul className="list">
          {visible.map((t) => (
            <TodoItem
              key={t.id}
              task={t}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
            />
          ))}
        </ul>
      )}

      <footer className="summary">
        <span>
          {left} task{left === 1 ? '' : 's'} left
        </span>
        {tasks.some((t) => t.done) && (
          <button className="link" onClick={clearDone}>
            Clear completed
          </button>
        )}
      </footer>
    </section>
  )
}
