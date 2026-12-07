import express from 'express';
import { getTask, addTask, updateTask, deleteTask, clearCompleted } from '../controllers/taskControllers.js';

const router = express.Router();

// GET all records
router.get("/", getTask);

// POST – add new task
router.post("/add", addTask);

// PUT – edit or mark as done
router.put("/update/:id", updateTask);

// DELETE – delete all completed tasks (keep this above /delete/:id)
router.delete("/delete/completed", clearCompleted);

// DELETE – delete task by id
router.delete("/delete/:id", deleteTask);

export default router;
