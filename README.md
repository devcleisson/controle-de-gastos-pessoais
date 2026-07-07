# 💰 Meu Bolso — Controle de Gastos Pessoais

Aplicação web para cadastrar gastos, acompanhar o orçamento mensal e visualizar para onde o dinheiro está indo, por categoria.

## Funcionalidades

- Cadastro de gastos com descrição, valor e categoria
- Orçamento mensal editável, com barra de progresso
- Alerta visual quando o orçamento é ultrapassado
- Gráfico de pizza com o total gasto por categoria
- Histórico de gastos com opção de remover itens
- Dados salvos no navegador (localStorage) — persistem entre sessões

## Tecnologias

- React 19 (com Vite)
- [Recharts](https://recharts.org/) para o gráfico de categorias
- Hook customizado (`useLocalStorage`) para persistência de dados

## Como rodar o projeto

```bash
git clone https://github.com/devcleisson/controle-de-gastos-pessoais.git
cd controle-de-gastos-pessoais
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Estrutura do projeto

```
controle-gastos/
├── src/
│   ├── components/
│   │   ├── ExpenseForm.jsx     # Formulário de novo gasto
│   │   ├── ExpenseList.jsx     # Lista/histórico de gastos
│   │   ├── BudgetBar.jsx       # Orçamento e barra de progresso
│   │   └── CategoryChart.jsx   # Gráfico de pizza por categoria
│   ├── hooks/
│   │   └── useLocalStorage.js  # Persistência de estado no navegador
│   ├── categories.js           # Categorias fixas e suas cores
│   ├── App.jsx
│   └── App.css
└── index.html
```

## Decisões técnicas

- **`useLocalStorage` como hook genérico**: em vez de espalhar `localStorage.getItem/setItem` pela aplicação, criei um hook reutilizável que se comporta como `useState`, mas persiste automaticamente. Isso deixa o `App.jsx` limpo e a lógica de persistência centralizada em um único lugar.
- **Categorias fixas em vez de cadastráveis**: simplifica a experiência para o caso de uso de controle pessoal e evita gráfico com cores inconsistentes.
- **Orçamento editável inline**: clicar no valor do orçamento já abre a edição, sem precisar de uma tela separada.

## Autor

José Cleisson Barreto de Oliveira — [GitHub](https://github.com/devcleisson) | [LinkedIn](https://www.linkedin.com/in/josé-cleisson-9576b622b/)
