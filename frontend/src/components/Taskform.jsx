import { useState, useEffect } from "react";
import styles from "./Taskform.module.css";

const initialState = {
  title: "",
  description: "",
  status: "pending",
};

function Taskform({ onAddTask, onUpdateTask, editingTask, cancelEdit }) {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "pending",
      });
      setError("");
    } else {
      setFormData(initialState);
      setError("");
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Title cannot be empty");
      return;
    }
    if (editingTask) {
      onUpdateTask(editingTask._id, formData);
    } else {
      onAddTask(formData);
    }

    setFormData(initialState);
    setError("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>
        {editingTask ? "Edit Task" : "Add New Task"}
      </h2>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.field}>
        <label className={styles.label}>Title</label>
        <input
          className={styles.input}
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Description</label>
        <textarea
          className={styles.textarea}
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter task description "
          rows={3}
        />
      </div>

      <div className={styles.fieldInline}>
        <label className={styles.label}>Status</label>
        <select
          className={styles.select}
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.primaryBtn}>
          {editingTask ? "Update Task" : "Add Task"}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={cancelEdit}
            className={styles.secondaryBtn}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default Taskform;
