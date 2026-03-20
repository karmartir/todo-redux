# ✅ Todo App — Redux Toolkit

A minimal but fully functional todo list app built from scratch to practice real-world Redux Toolkit patterns — slices, actions, selectors, and custom middleware for persistence.

## ✨ Features

- Add, complete, and delete todos
- State persisted across page reloads via a custom `localStorage` middleware
- Built with React 19 and the React Compiler enabled

---

## 🛠️ Tech Stack

| | |
|---|---|
| Framework | React 19 |
| State management | Redux Toolkit (`createSlice`, `configureStore`) |
| React-Redux | `useSelector`, `useDispatch` |
| Persistence | Custom `localStorage` middleware |
| Build tool | Vite |

---

## 📦 Getting Started
```bash
git clone https://github.com/karmartir/todo-with-redux-tool-kit.git
cd todo-with-redux-tool-kit
npm install
npm run dev
```

---

## 🔑 Key Implementation Details

**Redux slice** — all todo logic (add, toggle, delete) lives in a single `createSlice` with typed actions, no boilerplate.

**Custom localStorage middleware** — instead of reaching for a third-party library, a hand-written Redux middleware intercepts every action and syncs the store to `localStorage`, so todos survive page reloads.

**React Compiler** — the project runs with the experimental React Compiler (`babel-plugin-react-compiler`), removing the need for manual `useMemo`/`useCallback` optimisation.

---

## 📚 What I Practised

- Setting up Redux Toolkit from scratch (`configureStore`, `createSlice`)
- Connecting React components to the store with `useSelector` and `useDispatch`
- Writing custom Redux middleware for side effects
- Working with React 19 and the React Compiler
