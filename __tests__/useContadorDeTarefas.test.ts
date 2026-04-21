import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";
import { Tarefa } from "@/data/tarefas";

describe("Hook useContadorDeTarefas", () => {
  const tarefasMock: Tarefa[] = [
    { id: 1, titulo: "Tarefa 1", concluida: true },
    { id: 2, titulo: "Tarefa 2", concluida: false },
    { id: 3, titulo: "Tarefa 3", concluida: true },
    { id: 4, titulo: "Tarefa 4", concluida: false },
  ];

  it("deve retornar total correto de tarefas", () => {
    const { result } = renderHook(() => useContadorDeTarefas(tarefasMock));
    expect(result.current.total).toBe(4);
  });

  it("deve retornar a quantidade correta de tarefas concluídas", () => {
    const { result } = renderHook(() => useContadorDeTarefas(tarefasMock));
    expect(result.current.concluidas).toBe(2);
  });

  it("deve retornar a quantidade correta de tarefas pendentes", () => {
    const { result } = renderHook(() => useContadorDeTarefas(tarefasMock));
    expect(result.current.pendentes).toBe(2);
  });

  it("deve retornar zeros para array vazio", () => {
    const { result } = renderHook(() => useContadorDeTarefas([]));
    expect(result.current.total).toBe(0);
    expect(result.current.concluidas).toBe(0);
    expect(result.current.pendentes).toBe(0);
  });

  it("deve atualizar contagens ao receber novo array de tarefas", () => {
    let tarefas = tarefasMock;
    const { result, rerender } = renderHook(() => useContadorDeTarefas(tarefas));

    expect(result.current.total).toBe(4);

    // Adiciona mais uma tarefa
    tarefas = [...tarefasMock, { id: 5, titulo: "Tarefa 5", concluida: false }];
    rerender();

    expect(result.current.total).toBe(5);
    expect(result.current.pendentes).toBe(3);
  });

  it("deve funcionar corretamente quando todas as tarefas estão concluídas", () => {
    const todasConcluidas: Tarefa[] = tarefasMock.map((t) => ({
      ...t,
      concluida: true,
    }));
    const { result } = renderHook(() => useContadorDeTarefas(todasConcluidas));

    expect(result.current.concluidas).toBe(4);
    expect(result.current.pendentes).toBe(0);
  });

  it("deve funcionar corretamente quando nenhuma tarefa está concluída", () => {
    const nenhumaConcluida: Tarefa[] = tarefasMock.map((t) => ({
      ...t,
      concluida: false,
    }));
    const { result } = renderHook(() => useContadorDeTarefas(nenhumaConcluida));

    expect(result.current.concluidas).toBe(0);
    expect(result.current.pendentes).toBe(4);
  });
});
