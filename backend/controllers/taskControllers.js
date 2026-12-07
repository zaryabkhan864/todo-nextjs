import mongoose from "mongoose";
import Task from "../models/Task.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET all records (newest first)
export const getTask = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ completed: 1, createdAt: -1 });
        res.status(200).json({ message: "All tasks fetched successfully", data: tasks });
    } catch (error) {
        res.status(500).json({ message: "Server side error", error: error.message });
    }
};

// POST – add new task
export const addTask = async (req, res) => {
    try {
        const { title, priority, dueDate } = req.body;
        if (!title || !title.trim()) {
            return res.status(400).json({ message: "Title is required" });
        }
        const newTask = new Task({ title, priority, dueDate: dueDate || undefined });
        const taskSaved = await newTask.save();
        res.status(201).json({ message: "Task saved successfully", data: taskSaved });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: "Server side error", error: error.message });
    }
};

// PUT – update title, priority, due date or completed
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ message: "Invalid task id" });
        }

        const allowed = ["title", "completed", "priority", "dueDate"];
        const changes = {};
        for (const key of allowed) {
            if (req.body[key] !== undefined) changes[key] = req.body[key];
        }

        const task = await Task.findByIdAndUpdate(id, changes, { new: true, runValidators: true });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task updated successfully", data: task });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: "Server side error", error: error.message });
    }
};

// DELETE – delete task by id
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ message: "Invalid task id" });
        }
        const task = await Task.findByIdAndDelete(id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task deleted successfully", data: { _id: id } });
    } catch (error) {
        res.status(500).json({ message: "Server side error", error: error.message });
    }
};

// DELETE – remove every completed task
export const clearCompleted = async (req, res) => {
    try {
        const result = await Task.deleteMany({ completed: true });
        res.status(200).json({ message: `${result.deletedCount} tasks removed` });
    } catch (error) {
        res.status(500).json({ message: "Server side error", error: error.message });
    }
};
