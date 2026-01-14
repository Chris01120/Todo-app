"use client";

import { useState } from "react";

const TaskInput = ({ onAddTask }) => {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  const handleSubmit = () => {
    if (!title.trim( )) return;
    onAddTask({ title, notes, dueDate });
    setTitle("");
    setNotes("");
    setDueDate("");
    setShowNotes(false);
  };

  return (
    <div className="page">
    <div className="task-input-wrapper" style={{backgroundColor: "#fff", padding: "16px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", marginBottom: "24px",}}>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          style={{flex: 4, padding: "10px", borderRadius: "8px", border: "1px solid #ddd", outline: "none", transition: "all 0.2s",}}
          onFocus={(e) => (e.target.style.borderColor = "#059669")}
          onBlur={(e) => (e.target.style.borderColor = "#ddd")}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ flex: 1, width:"30px", padding: "10px", borderRadius: "8px", border: "1px solid #ddd", outline: "none", transition: "all 0.2s",flexShrink:"1",}}
          onFocus={(e) => (e.target.style.borderColor = "#059669")}
          onBlur={(e) => (e.target.style.borderColor = "#ddd")}
        />
        <button
          onClick={handleSubmit}
          style={{ flex: 1, backgroundColor: "#059669", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer",flexShrink:"1", transition: "transform 0.2s",}}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          +
        </button>
      </div>

      <div style={{ marginTop: "12px" }}>
        <button
          onClick={() => setShowNotes(!showNotes)}
          style={{
            background: "transparent",
            border: "none",
            color: "#059669",
            fontWeight: "500",
            cursor: "pointer",
            transition: "color 0.2s",
            flexShrink:"1",
          }}
          onMouseEnter={(e) => (e.target.style.color = "#047857")}
          onMouseLeave={(e) => (e.target.style.color = "#059669")}
        >
          {showNotes ? "Hide notes" : "Add notes"}
        </button>

        {showNotes && (
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ width: "100%", marginTop: "8px", padding: "10px", borderRadius: "8px", border: "1px solid #ddd", resize: "none", outline: "none", transition: "all 0.2s",}}
            placeholder="Notes..."
          />
        )}
        </div>
      </div>
    </div>
  );
};

export default TaskInput;
