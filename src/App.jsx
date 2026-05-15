import { useState } from "react";

export default function App() {
  const [code, setCode] = useState("");
  const [messages, setMessages] = useState([]);

  async function sendCode() {
    if (!code.trim()) return;

    const res = await fetch("http://127.0.0.1:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: code },
      { role: "ai", text: data.analysis },
    ]);

    setCode("");
  }

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Arial",
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>🧠 CodeMind AI Chat</h1>

      {/* CHAT */}
      <div style={{ marginBottom: 20 }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              margin: "10px 0",
              padding: "10px",
              borderRadius: 10,
              background: msg.role === "ai" ? "#1e293b" : "#22c55e",
              color: msg.role === "ai" ? "white" : "black",
            }}
          >
            <b>{msg.role === "ai" ? "IA" : "Você"}:</b>

            <pre style={{ whiteSpace: "pre-line" }}>
              {msg.text}
            </pre>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <textarea
        rows="6"
        style={{
          width: "100%",
          padding: 10,
          borderRadius: 8,
        }}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Digite seu código aqui..."
      />

      <button
        onClick={sendCode}
        style={{
          marginTop: 10,
          padding: 10,
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Enviar
      </button>
    </div>
  );
}