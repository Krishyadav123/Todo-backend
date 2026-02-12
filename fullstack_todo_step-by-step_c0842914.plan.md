---
name: Fullstack Todo Step-by-Step
overview: "A beginner-friendly, ordered plan to build a fullstack todo app: Node/Express backend with MongoDB Atlas and full CRUD, then a React frontend that talks to the API."
todos: []
isProject: false
---

# Fullstack Todo App – Step-by-Step Plan

This plan is written so you can follow it in order. Each step builds on the previous one.

---

## Phase 1: Backend setup

### Step 1.1 – Create the Node project

- In [Todo-backend](Todo-backend): run `npm init -y` to create `package.json`.
- Install: `express`, `mongoose`, `cors`, `dotenv`.
- Create a `.env` file (and add it to `.gitignore`) for your MongoDB connection string.

### Step 1.2 – MongoDB Atlas (database in the cloud)

- Sign up at [MongoDB Atlas](https://www.mongodb.com/atlas).
- Create a free cluster (M0).
- Create a database user (username + password; save the password).
- In Network Access, add IP `0.0.0.0` so your app can connect from anywhere (fine for learning).
- Get the connection string (Connect → Drivers) and put it in `.env` as `MONGO_URI`, with your real username, password, and optional DB name (e.g. `todo-db`).

### Step 1.3 – Connect the app to MongoDB

- Create a small file (e.g. `config/db.js`) that uses `mongoose.connect(process.env.MONGO_URI)`.
- In your main file (e.g. `index.js`), load `dotenv`, call this connect function when the app starts, and start the Express server on a port (e.g. 5000).

### Step 1.4 – Todo model (shape of one todo)

- Create `models/Todo.js`.
- Define a Mongoose schema: e.g. `title` (String, required), `completed` (Boolean, default false), optionally `createdAt` (Date).
- Export the model: `mongoose.model('Todo', todoSchema)`.

### Step 1.5 – CRUD API routes

- Create `routes/todos.js` and define:
  - **POST /api/todos** – create todo (read `title` from `req.body`, save, return the new todo).
  - **GET /api/todos** – get all todos (`Todo.find()`).
  - **GET /api/todos/:id** – get one todo (`Todo.findById(req.params.id)`).
  - **PUT /api/todos/:id** – update todo (`Todo.findByIdAndUpdate` with `req.body`).
  - **DELETE /api/todos/:id** – delete todo (`Todo.findByIdAndDelete`).
- In `index.js`: use `express.json()` and `cors()`, then mount the routes with `app.use('/api/todos', todoRoutes)`.

### Step 1.6 – Test the backend

- Start the server and test with Postman or Thunder Client: create a todo (POST), get all (GET), get one (GET by id), update (PUT), delete (DELETE). Fix any errors before moving on.

---

## Phase 2: React frontend

### Step 2.1 – Create the React app

- In a separate folder (e.g. `todo-frontend`), create a React app (e.g. with Vite: `npm create vite@latest . -- --template react`).
- Install dependencies and run the dev server to confirm it works.

### Step 2.2 – Connect frontend to backend

- Decide the backend base URL (e.g. `http://localhost:5000`).
- Use `fetch` or `axios` to call:
  - `GET http://localhost:5000/api/todos` – list todos.
  - `POST http://localhost:5000/api/todos` – body `{ title: "..." }` – add todo.
  - `PUT http://localhost:5000/api/todos/:id` – body `{ title, completed }` – update todo.
  - `DELETE http://localhost:5000/api/todos/:id` – delete todo.
- Handle loading and errors (e.g. show a message if the backend is not running).

### Step 2.3 – Todo list UI

- Show all todos in a list (from GET).
- Each item: title, completed state (e.g. checkbox), and buttons to edit and delete.
- “Add todo” form: input + button that sends POST and then refreshes the list (or appends the new item to state).

### Step 2.4 – Toggle, edit, delete

- Checkbox (or button) to toggle `completed`: call PUT with the todo’s `id` and updated `completed` value, then refresh list or update state.
- Edit: allow changing title (inline or small form), then PUT with the same `id` and new `title`.
- Delete: call DELETE with the todo’s `id`, then remove it from the list in state or refetch.

### Step 2.5 – Polish

- Simple styling so the list and buttons are clear.
- Ensure the backend is started when you develop (run backend in one terminal, React in another).

---

## Flow overview

```mermaid
sequenceDiagram
  participant User
  participant React
  participant Express
  participant MongoDB

  User->>React: Add / edit / delete todo
  React->>Express: HTTP request (GET/POST/PUT/DELETE)
  Express->>MongoDB: Mongoose (find/save/update/delete)
  MongoDB-->>Express: Data
  Express-->>React: JSON response
  React-->>User: Update UI
```



---

## Suggested file layout

**Backend (Todo-backend)**  

- `.env` – `MONGO_URI`  
- `package.json`  
- `index.js` – app entry, CORS, JSON, mount routes, connect DB, listen  
- `config/db.js` – mongoose connect  
- `models/Todo.js` – schema + model  
- `routes/todos.js` – CRUD handlers

**Frontend (e.g. todo-frontend)**  

- React app with components for: todo list, todo item (with checkbox, edit, delete), add-todo form, and API calls (one place or a small `api.js`).

---

## Order of work

Do Phase 1 (Steps 1.1–1.6) completely before Phase 2. Within each phase, follow the steps in order. When you’re ready to implement, you can run through one step at a time and ask for the exact code for that step if you want.