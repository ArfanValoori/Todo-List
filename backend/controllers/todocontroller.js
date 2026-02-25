const Todo = require("../models/Todo");

// Create Todo
exports.createTodo = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const todo = await Todo.create({ title, description });
    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
};

// Get Todos with Pagination
exports.getTodos = async (req, res, next) => {
  try {
    const { page = 1, limit = 5 } = req.query;
    const skip = (page - 1) * limit;

    const todos = await Todo.find().skip(skip).limit(Number(limit));
    const total = await Todo.countDocuments();

    res.status(200).json({
      todos,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Todo
exports.getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json(todo);
  } catch (error) {
    next(error);
  }
};

// Update Todo
exports.updateTodo = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description, status },
      { new: true }
    );
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json(todo);
  } catch (error) {
    next(error);
  }
};

// Delete Todo
exports.deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    next(error);
  }
};
