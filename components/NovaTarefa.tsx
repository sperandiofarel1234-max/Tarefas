"use client";

import { useState, FormEvent } from "react";
import { Tarefa } from "@/data/tarefas";

interface NovaTarefaProps {
  onAdicionar: (tarefa: Tarefa) => void;
}

export default function NovaTarefa({ onAdicionar }: NovaTarefaProps) {
  const [titulo, setTitulo] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!titulo.trim()) { setErro("Título não pode ser vazio."); return; }
    onAdicionar({ id: Date.now(), titulo: titulo.trim(), concluida: false });
    setTitulo("");
    setErro("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Formulário de nova tarefa"
      style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "32px" }}
    >
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          id="titulo-tarefa"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Adicionar nova tarefa…"
          aria-label="Título da tarefa"
          style={{
            flex: 1,
            background: "var(--surface)",
            border: `1px solid ${erro ? "var(--danger)" : "var(--border)"}`,
            borderRadius: "var(--radius)",
            color: "var(--text)",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 300,
            padding: "12px 16px",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = erro ? "var(--danger)" : "var(--border)"; }}
        />
        <button
          type="submit"
          aria-label="Adicionar Tarefa"
          style={{
            background: "var(--accent)",
            border: "none",
            borderRadius: "var(--radius)",
            color: "#0e0e0f",
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 500,
            padding: "12px 22px",
            whiteSpace: "nowrap",
            transition: "opacity 0.15s, transform 0.1s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          + Adicionar
        </button>
      </div>

      {erro && (
        <p role="alert" style={{ color: "var(--danger)", fontSize: "12px", paddingLeft: "4px" }}>
          {erro}
        </p>
      )}
    </form>
  );
}
