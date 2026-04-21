import { useMemo } from "react";
import { Tarefa } from "@/data/tarefas";

interface ContadorDeTarefas {
  total: number;
  concluidas: number;
  pendentes: number;
}

/**
 * Hook personalizado que retorna contagens de tarefas.
 * @param tarefas - Array de tarefas a ser contabilizado.
 */
export function useContadorDeTarefas(tarefas: Tarefa[]): ContadorDeTarefas {
  const contagem = useMemo(() => {
    const total = tarefas.length;
    const concluidas = tarefas.filter((t) => t.concluida).length;
    const pendentes = total - concluidas;
    return { total, concluidas, pendentes };
  }, [tarefas]);

  return contagem;
}
