# 📚 MERN Stack Learning Guide

Welcome! This project is a simple **Todo List** built using the **MERN Stack**. MERN stands for:
- **M**ongoDB (Database)
- **E**xpress (Backend Framework)
- **R**eact (Frontend Framework)
- **N**ode.js (Runtime Environment)

---

## 🏗️ Architecture Overview

Think of the MERN stack like a restaurant:
1. **React (The Waiter/Front-of-House)**: This is what the user sees. It takes orders (user input) and shows the menu (UI).
2. **Express & Node (The Kitchen)**: This is the backend. It receives orders from the waiter, processes them (logic), and asks the pantry for ingredients.
3. **MongoDB (The Pantry)**: This is the database. It stores all the data (todos) permanently.

---

## 📂 Project Structure

```text
simple_crud/
├── client/          # Frontend (React)
│   ├── src/
│   │   ├── App.js   # Main logic & UI
│   │   └── App.css  # Styling
├── server/          # Backend (Node + Express)
│   ├── server.js    # Database connection & API routes
```

---

## 🛠️ How it Works (The Flow)

### 1. The Database (MongoDB)
In `server/server.js`, we define a **Schema**. This is like a blueprint for our data:
```javascript
const todoSchema = new mongoose.Schema({
  text: { type: String, required: true }
});
```

### 2. The API (Express)
The backend provides **endpoints** (URLs) that the frontend can call to perform "CRUD" actions:
- **C**reate: `POST /todos`
- **R**ead: `GET /todos`
- **U**pdate: `PUT /todos/:id`
- **D**elete: `DELETE /todos/:id`

### 3. The UI (React)
In `client/src/App.js`, we use **Axios** to send requests to those URLs. We also use **Hooks**:
- `useState`: Stores the todos so React can show them on the screen.
- `useEffect`: Automatically runs a function (like fetching todos) when the page first loads.

---

## 🚀 How to Learn from this Code

1. **Start with the Server**: Open `server/server.js`. Read the comments. See how we connect to MongoDB and how the routes are written.
2. **Move to the Client**: Open `client/src/App.js`. Look at how the `fetchTodos` function calls the backend and updates the `todos` state.
3. **Experiment**: 
   - Try changing the background color in `App.css`.
   - Try adding a "priority" field to the todo (e.g., High, Medium, Low).
     - *Hint: You'll need to update the schema in the server and the form in the client!*

Happy Coding! 💻✨
