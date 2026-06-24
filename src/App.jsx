import React, { useState } from "react";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const addAssignment = () => {
    if (title && deadline) {
      setAssignments([
        ...assignments,
        { title, deadline, status: "Pending" }
      ]);
      setTitle("");
      setDeadline("");
    }
  };

  const markSubmitted = (index) => {
    const updated = [...assignments];
    updated[index].status = "Submitted";
    setAssignments(updated);
  };

  const deleteAssignment = (index) => {
    setAssignments(assignments.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>College Assignment Submission Tracker</h2>

      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <button onClick={addAssignment}>Add</button>

      <ul>
        {assignments.map((item, index) => (
          <li key={index}>
            <b>{item.title}</b> - {item.deadline} - {item.status}
            <button onClick={() => markSubmitted(index)}>
              Submit
            </button>
            <button onClick={() => deleteAssignment(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;