const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readTasks, writeTasks } = require('../data/store');

const router = express.Router();

const VALID_STATUSES = ['pending', 'in-progress', 'completed'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

function validateTaskInput(body, { partial = false } = {}) {
  const errors = [];

  if (!partial || body.title !== undefined) {
    if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('title is required and must be a non-empty string');
    }
  }

  if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  if (body.priority !== undefined && !VALID_PRIORITIES.includes(body.priority)) {
    errors.push(`priority must be one of: ${VALID_PRIORITIES.join(', ')}`);
  }

  return errors;
}

// GET /api/tasks - list all tasks, with optional filters
router.get('/', (req, res) => {
  let tasks = readTasks();
  const { status, priority } = req.query;

  if (status) {
    tasks = tasks.filter((t) => t.status === status);
  }
  if (priority) {
    tasks = tasks.filter((t) => t.priority === priority);
  }

  res.json({ count: tasks.length, tasks });
});

// GET /api/tasks/:id - get a single task
router.get('/:id', (req, res) => {
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// POST /api/tasks - create a new task
router.post('/', (req, res) => {
  const errors = validateTaskInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const tasks = readTasks();
  const now = new Date().toISOString();

  const newTask = {
    id: uuidv4(),
    title: req.body.title.trim(),
    description: req.body.description || '',
    status: req.body.status || 'pending',
    priority: req.body.priority || 'medium',
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - update an existing task
router.put('/:id', (req, res) => {
  const errors = validateTaskInput(req.body, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const updatedTask = {
    ...tasks[index],
    ...req.body,
    id: tasks[index].id, // id is immutable
    updatedAt: new Date().toISOString()
  };

  tasks[index] = updatedTask;
  writeTasks(tasks);

  res.json(updatedTask);
});

// DELETE /api/tasks/:id - delete a task
router.delete('/:id', (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);

  res.json({ message: 'Task deleted', task: deleted });
});

module.exports = router;
