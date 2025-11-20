import styles from "./TaskItem.module.css";
function TaskItem({ task, onEdit, onDelete }) {
  const created = new Date(task.createdAt).toLocaleString();
  const updated = new Date(task.updatedAt).toLocaleString();

  return (
    <li className={styles.item}>
      <div className={styles.content}>
        <h3 className={styles.title}>{task.title}</h3>
        {task.description && (
          <p className={styles.description}>{task.description}</p>
        )}
        <p className={styles.meta}>
          <span className={styles[`status-${task.status}`]}>
            Status: {task.status}
          </span>
          {" | "}Created: {created}
          {" | "}Updated: {updated}
        </p>
      </div>

      <div className={styles.actions}>
        <button onClick={onEdit} className={styles.editBtn}>
          Edit
        </button>
        <button onClick={onDelete} className={styles.deleteBtn}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
