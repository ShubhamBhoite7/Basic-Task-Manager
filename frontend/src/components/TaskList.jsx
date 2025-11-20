import styles from "./TaskList.module.css";
import TaskItem from "./TaskItem";
function TaskList({ tasks, onEdit, onDelete }) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  if (!safeTasks.length) {
    return <p>No tasks found. Add one above.</p>;
  }
  return (
    <div>
      <h2 className={styles.heading}>Tasks</h2>
      <ul className={styles.list}>
        {safeTasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onEdit={() => onEdit(task)}
            onDelete={() => onDelete(task._id)}
          />
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
