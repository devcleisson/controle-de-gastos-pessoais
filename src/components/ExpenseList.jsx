import { categoryById } from "../categories";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function ExpenseList({ expenses, onRemove }) {
  if (expenses.length === 0) {
    return (
      <p className="empty-state">
        Nenhum gasto cadastrado ainda. Adicione o primeiro no formulário acima.
      </p>
    );
  }

  const sorted = [...expenses].sort(
    (a, b) => new Date(b.data) - new Date(a.data)
  );

  return (
    <ul className="expense-list">
      {sorted.map((expense) => {
        const category = categoryById(expense.categoria);
        return (
          <li key={expense.id} className="expense-item">
            <span
              className="expense-item__dot"
              style={{ backgroundColor: category.color }}
              aria-hidden="true"
            />
            <div className="expense-item__info">
              <span className="expense-item__descricao">{expense.descricao}</span>
              <span className="expense-item__categoria">{category.label}</span>
            </div>
            <span className="expense-item__valor">
              {currencyFormatter.format(expense.valor)}
            </span>
            <button
              type="button"
              className="remove-button"
              onClick={() => onRemove(expense.id)}
              aria-label={`Remover gasto: ${expense.descricao}`}
              title="Remover"
            >
              ×
            </button>
          </li>
        );
      })}
    </ul>
  );
}
