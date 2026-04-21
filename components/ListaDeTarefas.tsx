"use client";

import { useState } from "react";
import { Tarefa } from "@/data/tarefas";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";
import NovaTarefa from "./NovaTarefa";

interface ListaDeTarefasProps {
  tarefasIniciais: Tarefa[];
}

export default function ListaDeTarefas({ tarefasIniciais }: ListaDeTarefasProps) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
  const { total, concluidas, pendentes } = useContadorDeTarefas(tarefas);

  const adicionarTarefa = (nova: Tarefa) => setTarefas((p) => [...p, nova]);
  const toggleConcluida = (id: number) =>
    setTarefas((p) => p.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)));

  const progresso = total === 0 ? 0 : Math.round((concluidas / total) * 100);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "60px 20px" }}>
      <div style={{ width: "100%", maxWidth: "560px" }}>

        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "10px" }}>
            Gerenciador de tarefas
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 8vw, 52px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--text)" }}>
            Minhas<br />
            <span style={{ color: "var(--accent)" }}>Tarefas.</span>
          </h1>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginBottom: "32px" }}>
          {[
            { label: "Total", value: total },
            { label: "Concluídas", value: concluidas },
            { label: "Pendentes", value: pendentes },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "16px", textAlign: "center" }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 700, color: label === "Concluídas" ? "var(--accent)" : "var(--text)" }}>
                {value}
              </p>
              <p style={{ fontSize: "11px", color: "var(--muted)", marginTop: "2px" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        {total > 0 && (
          <div style={{ marginBottom: "32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "12px", color: "var(--muted)" }}>Progresso</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "var(--accent)" }}>{progresso}%</span>
            </div>
            <div style={{ height: "4px", background: "var(--border)", borderRadius: "99px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progresso}%`, background: "var(--accent)", borderRadius: "99px", transition: "width 0.4s cubic-bezier(0.4,0,0.2,1)" }} />
            </div>
          </div>
        )}

        {/* Form */}
        <NovaTarefa onAdicionar={adicionarTarefa} />

        {/* Divider */}
        <div style={{ borderTop: "1px solid var(--border)", marginBottom: "20px" }} />

        {/* Task list */}
        <ul aria-label="Lista de tarefas" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
          {tarefas.length === 0 && (
            <li style={{ textAlign: "center", padding: "40px 0", color: "var(--muted)", fontSize: "14px" }}>
              Nenhuma tarefa ainda. Adicione a primeira! 👆
            </li>
          )}
          {tarefas.map((tarefa) => (
            <li
              key={tarefa.id}
              style={{
                background: "var(--surface)",
                border: `1px solid ${tarefa.concluida ? "var(--accent-2)" : "var(--border)"}`,
                borderRadius: "var(--radius)",
                padding: "14px 16px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                transition: "opacity 0.2s, border-color 0.2s",
                opacity: tarefa.concluida ? 0.55 : 1,
                cursor: "pointer",
              }}
              onClick={() => toggleConcluida(tarefa.id)}
            >
              {/* Visual checkbox */}
              <div style={{
                width: "20px", height: "20px", borderRadius: "6px",
                border: `2px solid ${tarefa.concluida ? "var(--accent)" : "var(--border)"}`,
                background: tarefa.concluida ? "var(--accent)" : "transparent",
                flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.15s", pointerEvents: "none",
              }}>
                {tarefa.concluida && (
                  <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                    <path d="M1 4L4 7L10 1" stroke="#0e0e0f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>

              {/* Real checkbox (accessible, clickable) */}
              <input
                type="checkbox"
                checked={tarefa.concluida}
                onChange={() => toggleConcluida(tarefa.id)}
                aria-label={`Marcar "${tarefa.titulo}" como ${tarefa.concluida ? "pendente" : "concluída"}`}
                onClick={(e) => e.stopPropagation()}
                style={{ position: "absolute", opacity: 0 }}
              />

              <span style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 400,
                textDecoration: tarefa.concluida ? "line-through" : "none",
                color: "var(--text)", flex: 1,
              }}>
                {tarefa.titulo}
              </span>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
