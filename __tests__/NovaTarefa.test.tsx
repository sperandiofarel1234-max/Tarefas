import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NovaTarefa from "@/components/NovaTarefa";
import { Tarefa } from "@/data/tarefas";

describe("Componente <NovaTarefa />", () => {
  const mockOnAdicionar = jest.fn();

  beforeEach(() => {
    mockOnAdicionar.mockClear();
  });

  it("deve renderizar o campo de input e o botão", () => {
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    expect(screen.getByLabelText(/título da tarefa/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /adicionar tarefa/i })).toBeInTheDocument();
  });

  it("deve atualizar o valor do input ao digitar", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "Minha nova tarefa");

    expect(input).toHaveValue("Minha nova tarefa");
  });

  it("deve exibir erro ao tentar submeter com input vazio", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/título não pode ser vazio/i);
    expect(mockOnAdicionar).not.toHaveBeenCalled();
  });

  it("deve exibir erro ao submeter apenas espaços em branco", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "   ");
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(mockOnAdicionar).not.toHaveBeenCalled();
  });

  it("deve chamar onAdicionar com a nova tarefa ao submeter formulário válido", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "Tarefa de teste");
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));

    expect(mockOnAdicionar).toHaveBeenCalledTimes(1);

    const tarefaRecebida: Tarefa = mockOnAdicionar.mock.calls[0][0];
    expect(tarefaRecebida.titulo).toBe("Tarefa de teste");
    expect(tarefaRecebida.concluida).toBe(false);
    expect(tarefaRecebida.id).toEqual(expect.any(Number));
  });

  it("deve limpar o input após submissão bem-sucedida", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "Tarefa a ser limpa");
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));

    expect(input).toHaveValue("");
  });

  it("deve remover a mensagem de erro após submissão bem-sucedida", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    // Primeiro dispara o erro
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));
    expect(screen.getByRole("alert")).toBeInTheDocument();

    // Depois submete com valor válido
    await user.type(screen.getByLabelText(/título da tarefa/i), "Tarefa válida");
    await user.click(screen.getByRole("button", { name: /adicionar tarefa/i }));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("deve permitir submissão via tecla Enter", async () => {
    const user = userEvent.setup();
    render(<NovaTarefa onAdicionar={mockOnAdicionar} />);

    const input = screen.getByLabelText(/título da tarefa/i);
    await user.type(input, "Tarefa via Enter{enter}");

    expect(mockOnAdicionar).toHaveBeenCalledTimes(1);
  });
});
