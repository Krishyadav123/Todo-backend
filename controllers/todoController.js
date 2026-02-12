const Todo = require('../models/Todo');


// ==============================
// GET Todos (pagination + search)
// ==============================
exports.getTodos = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    let filter = { user: req.user.id };

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    const todos = await Todo.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Todo.countDocuments(filter);

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      todos
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.getAllTodos = async (req, res) => {
//   try {
//     const todos = await Todo.find()
//       .populate("user", "name email role") // optional: show user info
//       .sort({ createdAt: -1 });

//     res.json(todos);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };



// ==============================
// CREATE Todo
// ==============================
exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title)
      return res.status(400).json({ error: 'Title is required' });

    const todo = await Todo.create({
      title,
      user: req.user.id
    });

    res.status(201).json(todo);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ==============================
// UPDATE Todo
// ==============================
exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      req.body,
      { new: true }
    );

    if (!todo)
      return res.status(404).json({ error: 'Todo not found' });

    res.json(todo);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ==============================
// DELETE Todo
// ==============================
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!todo)
      return res.status(404).json({ error: 'Todo not found' });

    res.json({ message: 'Todo deleted', todo });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
