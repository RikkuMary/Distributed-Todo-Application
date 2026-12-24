import { useState } from 'react'
import AuthForm from './components/AuthForm.jsx'
import TodoList from './components/TodoList.jsx'
import { currentUser, logout } from './storage.js'

export default function App() {
  const [user, setUser] = useState(currentUser())

  function handleLogout() {
    logout()
    setUser(null)
  }

  return (
    <div className="page">
      <header className="topbar">
        <h1>To-Do App</h1>
        {user && (
          <div className="who">
            <span>
              Signed in as <b>{user}</b>
            </span>
            <button className="ghost" onClick={handleLogout}>
              Log out
            </button>
          </div>
        )}
      </header>

      <main className="card">
        {user ? <TodoList key={user} user={user} /> : <AuthForm onLogin={setUser} />}
      </main>

      <footer className="credit">Rikku Mary Abraham · 26MTRCY011</footer>
    </div>
  )
}
