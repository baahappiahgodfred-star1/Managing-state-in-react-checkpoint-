import React, { useState, useEffect } from "react";

function TaskForm({ onSave, editTask }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  // fill when editing
  useEffect(() => {
    if (editTask) {
      setName(editTask.name);
      setDesc(editTask.description);
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (!name || !desc) {
      alert("Please fill all fields");
      return;
    }

    onSave({
      id: editTask ? editTask.id : null,
      name,
      description: desc
    });

    setName("");
    setDesc("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Task name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <button type="submit">
        {editTask ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default TaskForm;