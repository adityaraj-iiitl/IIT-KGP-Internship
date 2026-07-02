import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const API = "http://localhost:5000/tasks";

  // GET tasks from backend
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setTasks(data);
  };

  // ADD task
  async function handleAddTask() {
    if (newTask.trim() === "") return;

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ task: newTask }),
    });

    setNewTask("");
    fetchTasks(); // refresh list
  }

  // DELETE task
  async function deleteTask(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });

    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <div className="to-do-list">
      <h1>To-Do List</h1>

      <div className="input-container">
        <input
          type="text"
          style={{ fontSize: "25px", paddingLeft: "10px" }}
          placeholder="Enter a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />

        <button
          onClick={handleAddTask}
          style={{ backgroundColor: "green", fontSize: "25px" }}
        >
          Add Task
        </button>
      </div>

      <div className="task-container">
        {tasks.map((task) => (
          <div className="task-container" key={task.id}>
            <div className="task-row">
              <span className="text">{task.task}</span>

              <div className="buttons">
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{ backgroundColor: "red", fontSize: "25px" }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;