export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

const tarefasIniciais: Tarefa[] = [
  { id: 1, titulo: "Estudar Next.js 15", concluida: false },
  { id: 2, titulo: "Escrever testes unitários", concluida: false },
  { id: 3, titulo: "Revisar conceitos de App Router", concluida: true },
];

/**
 * Simula uma busca assíncrona de tarefas (como se fosse uma API).
 */
export async function getTarefas(): Promise<Tarefa[]> {
  return Promise.resolve(tarefasIniciais);
}
