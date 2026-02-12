require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
console.log('connectDB type:', typeof connectDB);
const todoRoutes = require('./routes/todos');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware: allow JSON body and cross-origin requests from React
app.use(express.json());
app.use(require('cors')());


// Basic route to check server is running
app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running' });
});

// Todo CRUD routes
app.use('/api/todos', todoRoutes);
app.use('/api/auth', authRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
