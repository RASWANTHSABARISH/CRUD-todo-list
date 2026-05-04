// --- 1. IMPORT NECESSARY TOOLS ---
const express = require('express'); // Express is our web server framework
const mongoose = require('mongoose'); // Mongoose helps us talk to MongoDB
const cors = require('cors'); // CORS allows our React app to talk to this server

// --- 2. INITIALIZE THE APP ---
const app = express();
const PORT = process.env.PORT || 4000; // The server will run on port 4000

// --- 3. MIDDLEWARE ---
// These are functions that run before our routes
app.use(cors()); // Enable CORS so the frontend can access the backend
app.use(express.json()); // Allow the server to understand JSON data sent in requests

// --- 4. DATABASE CONNECTION ---
// Replace 'todo-list' with whatever you want your database name to be
const mongoURI = 'mongodb://localhost:27017/todo-list';

mongoose.connect(mongoURI)
  .then(() => console.log('✅ Connected to MongoDB Successfully!'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- 5. DEFINE THE DATA MODEL ---
// This tells MongoDB how our "Todo" items should look
const todoSchema = new mongoose.Schema({
  text: { type: String, required: true }, // Every todo must have text
});

const Todo = mongoose.model('Todo', todoSchema);

// --- 6. ROUTES (CRUD Operations) ---

// [GET] - Get all todos from the database
app.get('/todos', async (req, res) => {
  try {
    const todos = await Todo.find(); // Find all documents in the 'todos' collection
    res.json(todos); // Send the list back to the frontend as JSON
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// [POST] - Create a new todo
app.post('/todos', async (req, res) => {
  try {
    const newTodo = new Todo({ text: req.body.text }); // Create a new instance from the data sent
    await newTodo.save(); // Save it to MongoDB
    res.json(newTodo); // Send back the created todo
  } catch (err) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// [PUT] - Update an existing todo by its ID
app.put('/todos/:id', async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id, // The ID of the todo to update
      { text: req.body.text }, // The new data
      { new: true } // This option returns the updated document instead of the old one
    );
    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// [DELETE] - Remove a todo by its ID
app.delete('/todos/:id', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// --- 7. START THE SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on: http://localhost:${PORT}`);
});