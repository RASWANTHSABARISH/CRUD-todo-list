// --- 1. IMPORT TOOLS ---
import React, { useState, useEffect } from 'react'; // React and its Hooks
import axios from 'axios'; // Axios helps us make HTTP requests to our server
import './App.css'; // Our styling

function App() {
  // --- 2. STATE MANAGEMENT ---
  // These variables store data that, when changed, trigger a re-render of the UI
  const [todos, setTodos] = useState([]); // Stores the list of todos from the database
  const [text, setText] = useState(''); // Stores what the user is typing in the "Add" input
  const [editingId, setEditingId] = useState(null); // Stores the ID of the todo being edited
  const [editingText, setEditingText] = useState(''); // Stores the temporary text while editing

  // --- 3. SIDE EFFECTS ---
  // useEffect runs when the component first loads
  useEffect(() => {
    fetchTodos(); // Fetch todos immediately when the app starts
  }, []);

  // --- 4. API FUNCTIONS (Talking to the Backend) ---

  // Get all todos
  const fetchTodos = async () => {
    try {
      const response = await axios.get("/todos"); // Makes a GET request to http://localhost:4000/todos
      setTodos(response.data); // Update the 'todos' state with the data from the server
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  // Add a new todo
  const addTodo = async (e) => {
    e.preventDefault(); // Stop the page from refreshing when the form is submitted
    if (!text) return; // Don't add empty todos

    try {
      await axios.post("/todos", { text }); // Send the new todo text to the server
      setText(''); // Clear the input field
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/todos/${id}`); // Send a DELETE request with the specific ID
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // Save an edited todo
  const updateTodo = async (id) => {
    try {
      await axios.put(`/todos/${id}`, { text: editingText }); // Send a PUT request to update text
      setEditingId(null); // Stop editing mode
      setEditingText(''); // Clear editing text
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // --- 5. THE USER INTERFACE (JSX) ---
  return (
    <div className="App">
      <header className="App-header">
        <h1>MERN Todo App 🚀</h1>
        <p>Simple CRUD for easy learning</p>
      </header>

      <main className="container">
        {/* SECTION: Add Todo Form */}
        <form className="add-form" onSubmit={addTodo}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs to be done?"
            required
          />
          <button type="submit" className="btn-add">Add Todo</button>
        </form>

        {/* SECTION: List of Todos */}
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo._id} className="todo-item">
              {editingId === todo._id ? (
                /* Mode: Editing */
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                  <button onClick={() => updateTodo(todo._id)} className="btn-save">Save</button>
                  <button onClick={() => setEditingId(null)} className="btn-cancel">Cancel</button>
                </div>
              ) : (
                /* Mode: Normal Viewing */
                <div className="view-mode">
                  <span>{todo.text}</span>
                  <div className="actions">
                    <button 
                      onClick={() => {
                        setEditingId(todo._id);
                        setEditingText(todo.text);
                      }} 
                      className="btn-edit"
                    >
                      Edit
                    </button>
                    <button onClick={() => deleteTodo(todo._id)} className="btn-delete">Delete</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

export default App;