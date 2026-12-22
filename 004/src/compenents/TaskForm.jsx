import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Moyenne");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    onAdd(title.trim(), priority);
    setTitle("");
    setPriority("Moyenne");
  };

  return (
    <form className="d-flex gap-2 mb-4" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control"
        placeholder="Ajouter une nouvelle tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        className="form-select w-auto"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="Haute">Haute</option>
        <option value="Moyenne">Moyenne</option>
        <option value="Basse">Basse</option>
      </select>
      <button type="submit" className="btn btn-primary px-4">
        Ajouter
      </button>
    </form>
  );
}