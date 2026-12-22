export default function TaskItem({ task, onToggle, onDelete }) {
  const couleurs = {
    Haute: "bg-danger",
    Moyenne: "bg-warning text-dark",
    Basse: "bg-success",
  };

  return (
    <div className="d-flex align-items-center justify-content-between border rounded-3 p-3 bg-white">
      <div className="form-check d-flex align-items-center gap-2 m-0 flex-grow-1 me-3">
        <input
          id={`task-${task.id}`}
          className="form-check-input mt-0"
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <label
          htmlFor={`task-${task.id}`}
          className={`form-check-label ${
            task.completed ? "text-decoration-line-through text-muted" : ""
          }`}
        >
          {task.title}
        </label>
      </div>

      <div className="d-flex align-items-center gap-3">
        <span className={`badge rounded-pill px-3 py-2 ${couleurs[task.priority]}`}>
          {task.priority}
        </span>

        <button
          className="btn btn-sm btn-link text-danger p-0"
          onClick={() => onDelete(task.id)}
        >
          <i className="bi bi-trash fs-5"></i>
        </button>
      </div>
    </div>
  );
}