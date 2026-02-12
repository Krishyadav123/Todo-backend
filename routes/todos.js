const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} = require('../controllers/todoController');
// const roleMiddleware = require('../middleware/roleMiddleware');


// ==============================
// Routes
// ==============================

router.get('/', authMiddleware, getTodos);

router.post('/', authMiddleware, createTodo);

router.put('/:id', authMiddleware, updateTodo);

router.delete('/:id', authMiddleware, deleteTodo);

// router.get(
//   '/admin/todos',
//   authMiddleware,
//   roleMiddleware("admin"),
//   getAllTodos
// );



module.exports = router;
