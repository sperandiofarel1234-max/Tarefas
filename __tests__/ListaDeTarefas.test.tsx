import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ListaDeTarefas from "@/components/ListaDeTarefas";
import { Tarefa } from "@/data/tarefas";

const tarefasMock: Tarefa[] = [
  { id: 1, titulo: "Estudar Next.js 15", concluida: false },
  { id: 2, titulo: "Escrever testes unitários", concluida: false },
  { id: 3, titulo: "Revisar App Router", concluida: true },
];

describe("Componente <ListaDeTarefas />", () => {
  it("deve renderizar o título principal", () => {
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    expect(screen.getByRole("heading", { name: /minhas tarefas/i })).toBeInTheDocument();
  });

  it("deve renderizar todas as tarefas recebidas", () => {
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    tarefasMock.forEach((tarefa) => {
      expect(screen.getByText(tarefa.titulo)).toBeInTheDocument();
    });
  });

  it("deve exibir o resumo correto com totais iniciais", () => {
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("deve renderizar lista vazia sem erros", () => {
    render(<ListaDeTarefas tarefasIniciais={[]} />);
    const lista = screen.getByRole("list", { name: /lista de tarefas/i });
    expect(lista).toBeInTheDocument();
    expect(screen.getByText(/nenhuma tarefa ainda/i)).toBeInTheDocument();
  });

  it("deve adicionar uma nova tarefa ao submeter o formulário", async () => {
    const user = userEvent.setup();
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "Nova tarefa adicionada");
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));
    expect(screen.getByText("Nova tarefa adicionada")).toBeInTheDocument();
  });

  it("deve atualizar os contadores após adicionar uma nova tarefa", async () => {
    const user = userEvent.setup();
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "Mais uma tarefa");
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("deve marcar uma tarefa como concluída ao clicar no checkbox", async () => {
    const user = userEvent.setup();
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    const checkbox = screen.getByLabelText(/marcar "estudar next.js 15"/i);
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it("deve renderizar checkboxes marcados para tarefas já concluídas", () => {
    render(<ListaDeTarefas tarefasIniciais={tarefasMock} />);
    const checkboxConcluida = screen.getByLabelText(/marcar "revisar app router"/i);
    expect(checkboxConcluida).toBeChecked();
  });
});
