import { useMemo } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { BudgetBar } from "./components/BudgetBar";
import { CategoryChart } from "./components/CategoryChart";
import "./App.css";

export default function App() {
  const [expenses, setExpenses] = useLocalStorage("gastos:lista", []);
  const [budget, setBudget] = useLocalStorage("gastos:orcamento", 2000);

  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + e.valor, 0),
    [expenses]
  );

  function handleAdd(expense) {
    setExpenses((prev) => [...prev, expense]);
  }

  function handleRemove(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Controle financeiro pessoal</span>
        <h1>Meu Bolso</h1>
        <p className="subtitle">
          Cadastre seus gastos, acompanhe o orçamento do mês e veja para onde seu dinheiro está indo.
        </p>
      </header>

      <BudgetBar budget={budget} totalSpent={totalSpent} onChangeBudget={setBudget} />

      <section className="panel">
        <h2 className="panel-title">Novo gasto</h2>
        <ExpenseForm onAdd={handleAdd} />
      </section>

      <section className="panel">
        <h2 className="panel-title">Gastos por categoria</h2>
        <CategoryChart expenses={expenses} />
      </section>

      <section className="panel">
        <h2 className="panel-title">Histórico</h2>
        <ExpenseList expenses={expenses} onRemove={handleRemove} />
      </section>

      <footer className="app-footer">
        <p>Seus dados ficam salvos apenas neste navegador.</p>
      </footer>
    </div>
  );
}
