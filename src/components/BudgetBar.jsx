import { useState } from "react";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function BudgetBar({ budget, totalSpent, onChangeBudget }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(budget));

  const percentage = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0;
  const isOverBudget = budget > 0 && totalSpent > budget;
  const remaining = budget - totalSpent;

  function handleSave() {
    const value = parseFloat(draft.replace(",", "."));
    if (!Number.isNaN(value) && value >= 0) {
      onChangeBudget(value);
    }
    setEditing(false);
  }

  return (
    <div className="budget-card">
      <div className="budget-card__header">
        <div>
          <span className="field-label">Orçamento mensal</span>
          {editing ? (
            <div className="budget-edit">
              <input
                type="text"
                inputMode="decimal"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
              <button type="button" onClick={handleSave}>Salvar</button>
            </div>
          ) : (
            <button
              type="button"
              className="budget-value"
              onClick={() => {
                setDraft(String(budget));
                setEditing(true);
              }}
              title="Clique para editar"
            >
              {currencyFormatter.format(budget)}
            </button>
          )}
        </div>

        <div className="budget-card__spent">
          <span className="field-label">Gasto até agora</span>
          <span className={`budget-spent-value ${isOverBudget ? "over" : ""}`}>
            {currencyFormatter.format(totalSpent)}
          </span>
        </div>
      </div>

      <div className="progress-track">
        <div
          className={`progress-fill ${isOverBudget ? "over" : ""}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className={`budget-status ${isOverBudget ? "over" : ""}`}>
        {isOverBudget
          ? `Você ultrapassou o orçamento em ${currencyFormatter.format(Math.abs(remaining))}.`
          : `Ainda restam ${currencyFormatter.format(remaining)} no orçamento deste mês.`}
      </p>
    </div>
  );
}
