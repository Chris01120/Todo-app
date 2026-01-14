"use client";

const TaskList = ({ tasks, deleteTask, toggleComplete }) => {
  if (tasks.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "24px",
          color: "#888",
          fontStyle: "italic",
          backgroundColor: "#f9fafb",
          borderRadius: "12px",
          marginTop: "16px",
        }}
      >
        No tasks yet! Add something to get started 🚀
      </div>
    );
  }

  return (
    <div style={{ marginTop: "16px" }}>
      {tasks.map((t) => (
        <div
          key={t.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#fff",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "8px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
            textDecoration: t.completed ? "line-through" : "none",
            opacity: t.completed ? 0.6 : 1,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 3px 10px rgba(0,0,0,0.12)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.08)")}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <span>{t.title}</span>
            {t.notes && <small style={{ color: "#555" }}>{t.notes}</small>}
            {t.dueDate && <small style={{ color: "#888" }}>{t.dueDate}</small>}
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => toggleComplete(t.id)}
              style={{
                cursor: "pointer",
                background: "#059669",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "4px 8px",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
              {t.completed ? "Undo" : "Done"}
            </button>
            <button
              onClick={() => deleteTask(t.id)}
              style={{
                cursor: "pointer",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "4px 8px",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
