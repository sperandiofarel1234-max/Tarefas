import { render, screen } from "@testing-library/react";
import { getTarefas } from "@/data/tarefas";
import ListaDeTarefas from "@/components/ListaDeTarefas";

/**
 * Teste da página principal (Home).
 * Como o Server Component usa async/await, testamos o comportamento
 * renderizando o ListaDeTarefas com os dados retornados por getTarefas().
 */
describe("Página Home (app/page.tsx)", () => {
  it("deve carregar e exibir as tarefas da fonte de dados", async () => {
    const tarefas = await getTarefas();
    render(<ListaDeTarefas tarefasIniciais={tarefas} />);

    // Verifica que as tarefas dos dados simulados aparecem na tela
    expect(screen.getByText("Estudar Next.js 15")).toBeInTheDocument();
    expect(screen.getByText("Escrever testes unitários")).toBeInTheDocument();
    expect(screen.getByText("Revisar conceitos de App Router")).toBeInTheDocument();
  });

  it("deve exibir o número correto de tarefas com base na fonte de dados", async () => {
    const tarefas = await getTarefas();
    render(<ListaDeTarefas tarefasIniciais={tarefas} />);

    // getTarefas retorna 3 itens por padrão
    const itens = screen.getAllByRole("listitem");
    expect(itens).toHaveLength(tarefas.length);
  });

  it("deve exibir o formulário para adicionar tarefas", async () => {
    const tarefas = await getTarefas();
    render(<ListaDeTarefas tarefasIniciais={tarefas} />);

    expect(screen.getByRole("button", { name: /adicionar tarefa/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/título da tarefa/i)).toBeInTheDocument();
  });

  it("getTarefas deve retornar uma Promise com array de tarefas", async () => {
    const tarefas = await getTarefas();
    expect(Array.isArray(tarefas)).toBe(true);
    expect(tarefas.length).toBeGreaterThan(0);
    expect(tarefas[0]).toHaveProperty("id");
    expect(tarefas[0]).toHaveProperty("titulo");
    expect(tarefas[0]).toHaveProperty("concluida");
  });
});
