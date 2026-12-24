// Simple persistence using the browser's localStorage (no database needed).

const USERS_KEY = 'todo_users'
const TASKS_KEY = 'todo_tasks'
const SESSION_KEY = 'todo_session'

// Demo accounts available on first run.
const DEMO_USERS = [
  { username: 'alice', password: 'alice123' },
  { username: 'bob', password: 'bob123' },
  { username: 'mike', password: 'mike123' },
]

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: keep working in memory */
  }
}

export function getUsers() {
  const users = read(USERS_KEY, null)
  if (users) return users
  write(USERS_KEY, DEMO_USERS)
  return DEMO_USERS
}

export function login(username, password) {
  const user = getUsers().find(
    (u) => u.username === username.trim().toLowerCase() && u.password === password
  )
  if (!user) return { ok: false, error: 'Wrong username or password.' }
  write(SESSION_KEY, user.username)
  return { ok: true, username: user.username }
}

export function register(username, password) {
  const name = username.trim().toLowerCase()
  if (name.length < 3) return { ok: false, error: 'Username must be at least 3 characters.' }
  if (password.length < 4) return { ok: false, error: 'Password must be at least 4 characters.' }
  const users = getUsers()
  if (users.some((u) => u.username === name)) {
    return { ok: false, error: 'That username is already taken.' }
  }
  write(USERS_KEY, [...users, { username: name, password }])
  write(SESSION_KEY, name)
  return { ok: true, username: name }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function currentUser() {
  return read(SESSION_KEY, null)
}

export function loadTasks(username) {
  const all = read(TASKS_KEY, {})
  return all[username] || []
}

export function saveTasks(username, tasks) {
  const all = read(TASKS_KEY, {})
  all[username] = tasks
  write(TASKS_KEY, all)
}
