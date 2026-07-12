import React from "react";

function TaskItem({ task, onDelete, onEdit, onToggle }) {
  return (
    <div className={`task ${task.completed ? "done" : ""}`}>
      <h3>{task.name}</h3>
      <p>{task.description}</p>

      <div className="task-buttons">
        <button
          className="btn-done"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          className="btn-edit"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="btn-delete"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;