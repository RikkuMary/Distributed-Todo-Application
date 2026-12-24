import { useState } from 'react'

export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)

  function save() {
    const title = draft.trim()
    if (title) onEdit(task.id, title)
    else setDraft(task.title)
    setEditing(false)
  }

  return (
    <li className={task.done ? 'item done' : 'item'}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as done`}
      />

      {editing ? (
        <input
          className="edit"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === 'Enter') save()
            if (e.key === 'Escape') {
              setDraft(task.title)
              setEditing(false)
            }
          }}
        />
      ) : (
        <span className="title" onDoubleClick={() => setEditing(true)} title="Double-click to edit">
          {task.title}
        </span>
      )}

      <button className="icon" onClick={() => setEditing(true)} aria-label="Edit task">
        ✎
      </button>
      <button className="icon danger" onClick={() => onDelete(task.id)} aria-label="Delete task">
        ✕
      </button>
    </li>
  )
}
