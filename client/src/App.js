import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const response = await axios.get("/todos");
    setTodos(response.data);
  };

  const addTodo = async (e) => {
    e.preventDefault();
    await axios.post("/todos", { text });
    setText('');
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`/todos/${id}`);
    fetchTodos();
  };

  const updateTodo = async (id) => {
    await axios.put(`/todos/${id}`, { text: editingText });
    setEditingId(null);
    setEditingText('');
    fetchTodos();
  };

  return (
    <div className="App">
      <h1>Simple Todo List (CRUD)</h1>

      {/* Add Todo */}
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new todo"
          required
        />
        <button type="submit">Add</button>
      </form>

      {/* Show Todos */}
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {editingId === todo._id ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <div className="todo-actions">
                  <button onClick={() => updateTodo(todo._id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <div className="todo-actions">
                  <button onClick={() => deleteTodo(todo._id)}>Delete</button>
                  <button onClick={() => {
                    setEditingId(todo._id);
                    setEditingText(todo.text);
                  }}>
                    Edit
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;