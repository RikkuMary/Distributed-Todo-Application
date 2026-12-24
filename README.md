# To-Do App (React + JavaScript)

**Student:** Rikku Mary Abraham (26MTRCY011)  
**Course:** Distributed Computing (25MTCSEDE52), M.Tech Cybersecurity, JAIN (Deemed-to-be University)

A small to-do list app built with React and Vite. There is no database or server: tasks are saved in the browser's localStorage, separately for each user.

## Features

- Log in, register and log out
- Add, edit (double-click or ✎), complete and delete tasks
- Filter by All, Active or Done, and clear completed tasks
- Each user sees only their own tasks, and they are kept after a page refresh

## Run

Needs Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

To make a production build in `dist/`:

```bash
npm run build
npm run preview
```

## Demo accounts

| Username | Password |
|----------|----------|
| alice    | alice123 |
| bob      | bob123   |
| mike     | mike123  |

You can also create your own account with Register.

## Project structure

```
todo-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # starts React
    ├── App.jsx               # login screen or task list
    ├── storage.js            # users, session and tasks in localStorage
    ├── styles.css
    └── components/
        ├── AuthForm.jsx      # log in / register form
        ├── TodoList.jsx      # add, filter and list tasks
        └── TodoItem.jsx      # one task: toggle, edit, delete
```
