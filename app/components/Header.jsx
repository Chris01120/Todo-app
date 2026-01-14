"use client"
import React from 'react'


const header = () => {
  return (
    <div style={{ padding: "40px", fontFamily: "Inter, sans-serif", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "56px", height: "56px", borderRadius: "1rem", backgroundColor: "#e5f0ebff", marginBottom: "16px",}}>
      <svg xmlns="http://www.w3.org/2000/svg"width="28px"height="28px"viewBox="0 0 24 24"fill="none"stroke="currentColor"strokeWidth="2"strokeLinecap="round"strokeLinejoin="round"style={{ color: "#0e996bff" }}><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></svg>
      </div>
      <h1 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "4px" }}>
        Tasks Board
      </h1>
      <p style={{ color: "#666", marginBottom: "5px", fontSize: "18px"}}>
        Manage your workflow effortlessly
      </p>
    </div>
  )
}

export default header
