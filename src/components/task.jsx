import React, { useState, useEffect } from "react";

export function Task() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("All");

  // ✏️ Edit states
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ➕ Add Task
  const handleClick = () => {
    if (inputValue.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  // ✔ Toggle
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ❌ Delete
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // ✏️ Start Edit
  const startEdit = (task) => {
    setEditId(task.id);
    setEditValue(task.text);
  };

  // 💾 Save Edit
  const saveEdit = () => {
    if (editValue.trim() === "") return;

    setTasks(
      tasks.map((task) =>
        task.id === editId ? { ...task, text: editValue } : task
      )
    );
    setEditId(null);
  };

  // 🔍 Filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  // 📊 Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  const progress =
    totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  return (
    <div className="container">
      <h1 className="title">Task App</h1>

      {/* Input */}
      <div className="inputSection">
        <input
          type="text"
          placeholder="Enter your task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleClick();
          }}
        />
        <button onClick={handleClick}>Add</button>
      </div>

      {/* Filters */}
      <div className="filters">
        {["All", "Pending", "Completed"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="stats">
        <span>Total: {totalTasks}</span>
        <span>Completed: {completedTasks}</span>
      </div>

      {/* Progress Bar */}
      <div className="progressBar">
        <div
          className="progressFill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Task List */}
      <ul className="taskList">
        {filteredTasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>

            {/* LEFT (task box) */}
            <div className="taskContent">
              <span className="bullet"></span>

              {editId === task.id ? (
                <input
                  className="editInput"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit();
                  }}
                />
              ) : (
                <span
                  className="taskText"
                  onClick={() => toggleTask(task.id)}
                >
                  {task.text}
                </span>
              )}
            </div>

            {/* RIGHT (buttons OUTSIDE box) */}
            <div className="actionButtons">
              {editId === task.id ? (
                <button title="Save" onClick={saveEdit}>💾</button>
              ) : task.completed ? (
                <span className="tick">✔</span>
              ) : (
                <>
                  <button
                    className="editBtn"
                    title="Edit"
                    onClick={() => startEdit(task)}
                  >
                    ✏️
                  </button>

                  <button
                    className="deleteBtn"
                    title="Delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    ❌
                  </button>
                </>
              )}
            </div>

          </li>
        ))}
      </ul>
    </div>
  );
}