import { useState } from "react";
import { CATEGORIES } from "../categories";

export function ExpenseForm({ onAdd }) {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIES[0].id);
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const valorNumerico = parseFloat(valor.replace(",", "."));

    if (!descricao.trim()) {
      setErro("Descreva o gasto antes de adicionar.");
      return;
    }

    if (Number.isNaN(valorNumerico) || valorNumerico <= 0) {
      setErro("Informe um valor válido, maior que zero.");
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      descricao: descricao.trim(),
      valor: valorNumerico,
      categoria,
      data: new Date().toISOString(),
    });

    setDescricao("");
    setValor("");
    setErro("");
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <div className="expense-form__row">
        <label className="field field--grow">
          <span className="field-label">Descrição</span>
          <input
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex: Almoço, Uber, Aluguel..."
          />
        </label>

        <label className="field">
          <span className="field-label">Valor (R$)</span>
          <input
            type="text"
            inputMode="decimal"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="0,00"
          />
        </label>
      </div>

      <div className="expense-form__row">
        <label className="field field--grow">
          <span className="field-label">Categoria</span>
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="add-button">
          Adicionar gasto
        </button>
      </div>

      {erro && <p className="form-error" role="alert">{erro}</p>}
    </form>
  );
}
