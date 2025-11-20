/* eslint-disable no-unused-vars */
import React from "react";
import styles from "./App.module.css";
import TaskItem from "./components/TaskItem";
import TaskList from "./components/TaskList";
import Taskform from "./components/Taskform";
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} from "./services/taskService";

import { useState, useEffect } from "react";

function App() {
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTask(response.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, []);

  const handleAddTask = async (taskData) => {
    try {
      await createTask(taskData);
      await fetchTask();
    } catch (error) {
      const message = error.response?.data?.message || "Error creating task";
      alert(message);
    }
  };

  const handleUpdateTask = async (id, task) => {
    try {
      await updateTask(id, task);
      setEditTask(null);
      await fetchTask();
    } catch (error) {
      const message = error.response?.data?.message || "Error updating task";
      alert(message);
    }
  };
  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      fetchTask();
    } catch (error) {
      const message = error.response?.data?.message || "Error deleting task";
      alert(message);
    }
  };

  return (
    <div className={styles.app}>
      <h1 className={styles.heading}>Task Manager</h1>

      <Taskform
        onAddTask={handleAddTask}
        onUpdateTask={handleUpdateTask}
        editingTask={editTask}
        cancelEdit={() => setEditTask(null)}
      />

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <TaskList
          tasks={task}
          onEdit={setEditTask}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}

export default App;
