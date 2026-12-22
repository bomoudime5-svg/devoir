import TaskItem from "./TaskItem";

export default function TaskList({ listeTaches, onToggle, onDelete }) {
  return (
    <div className="d-flex flex-column gap-2">
      {listeTaches.length === 0 && (
        <p className="text-center text-muted my-3">Aucune tâche à afficher</p>
      )}
      {listeTaches.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}