# 📝 Task App — Next.js 15 com Testes Unitários

Aplicação de lista de tarefas construída com **Next.js 15 (App Router)** e **TypeScript**, com cobertura de testes usando **Jest** e **Testing Library**.

---

## 🚀 Tecnologias

- [Next.js 15](https://nextjs.org/) — App Router + Server Components
- [TypeScript](https://www.typescriptlang.org/)
- [Jest](https://jestjs.io/) — framework de testes
- [Testing Library](https://testing-library.com/) — utilitários de teste para React
- [@testing-library/user-event](https://testing-library.com/docs/user-event/intro) — simulação de interações do usuário

---

## 📁 Estrutura do Projeto

```
task-app/
├── app/
│   ├── layout.tsx          # Layout raiz da aplicação
│   └── page.tsx            # Server Component — carrega tarefas
├── components/
│   ├── ListaDeTarefas.tsx  # Client Component — exibe lista e contadores
│   └── NovaTarefa.tsx      # Client Component — formulário de nova tarefa
├── data/
│   └── tarefas.ts          # Dados simulados + função getTarefas()
├── hooks/
│   └── useContadorDeTarefas.ts  # Hook personalizado de contagem
├── __tests__/
│   ├── NovaTarefa.test.tsx          # Testes do formulário
│   ├── useContadorDeTarefas.test.ts # Testes do hook
│   ├── ListaDeTarefas.test.tsx      # Testes da lista
│   └── page.test.tsx                # Testes da página principal
├── jest.config.ts
├── jest.setup.ts
├── next.config.ts
└── tsconfig.json
```

---

## ⚙️ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/task-app.git
cd task-app

# Instale as dependências
npm install
```

---

## ▶️ Executando a Aplicação

```bash
# Ambiente de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## 🧪 Executando os Testes

```bash
# Rodar todos os testes
npm test

# Modo watch (re-executa ao salvar arquivos)
npm run test:watch

# Gerar relatório de cobertura
npm run test:coverage
```

---

## 🧩 Funcionalidades

| Funcionalidade | Componente/Hook |
|---|---|
| Carrega tarefas (simulando API) | `app/page.tsx` + `data/tarefas.ts` |
| Exibe lista de tarefas | `ListaDeTarefas.tsx` |
| Adiciona nova tarefa | `NovaTarefa.tsx` |
| Valida input vazio | `NovaTarefa.tsx` |
| Marca tarefa como concluída | `ListaDeTarefas.tsx` |
| Conta total / concluídas / pendentes | `useContadorDeTarefas.ts` |

---

## 🧪 O que é testado

### `NovaTarefa.test.tsx`
- ✅ Renderização do input e botão
- ✅ Atualização do input ao digitar
- ✅ Erro ao submeter com campo vazio
- ✅ Erro ao submeter apenas espaços
- ✅ Chamada de `onAdicionar` com os dados corretos
- ✅ Limpeza do input após submissão
- ✅ Remoção do erro após submissão bem-sucedida
- ✅ Submissão via tecla Enter

### `useContadorDeTarefas.test.ts`
- ✅ Retorno do total correto
- ✅ Contagem de concluídas
- ✅ Contagem de pendentes
- ✅ Comportamento com array vazio
- ✅ Atualização ao receber novo array
- ✅ Todos concluídos / nenhum concluído

### `ListaDeTarefas.test.tsx`
- ✅ Renderização do título
- ✅ Exibição de todas as tarefas
- ✅ Resumo com contadores corretos
- ✅ Lista vazia sem erros
- ✅ Adição de nova tarefa
- ✅ Atualização de contadores após adição
- ✅ Toggle de checkbox (concluída/pendente)

### `page.test.tsx`
- ✅ Carregamento e exibição de dados reais da fonte
- ✅ Número correto de itens na lista
- ✅ Presença do formulário de adição
- ✅ Validação da estrutura retornada por `getTarefas()`

---

## 📌 Conceitos Praticados

- **Server Components** vs **Client Components** no App Router
- **Hooks personalizados** com `useMemo`
- **Formulários controlados** com `useState`
- **`renderHook`** para testar hooks isoladamente
- **`userEvent`** para simular interações reais do usuário
- **`jest.fn()`** para criar mocks de funções
- **`aria-label`** e acessibilidade em testes
