import { getTarefas } from "@/data/tarefas";
import ListaDeTarefas from "@/components/ListaDeTarefas";

/**
 * Server Component: busca as tarefas e repassa para o Client Component.
 */
export default async function Home() {
  const tarefas = await getTarefas();

  return <ListaDeTarefas tarefasIniciais={tarefas} />;
}
