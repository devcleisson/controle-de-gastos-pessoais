import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { categoryById } from "../categories";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="chart-tooltip">
      <strong>{name}</strong>
      <span>{currencyFormatter.format(value)}</span>
    </div>
  );
}

export function CategoryChart({ expenses }) {
  const totals = {};
  for (const expense of expenses) {
    totals[expense.categoria] = (totals[expense.categoria] ?? 0) + expense.valor;
  }

  const data = Object.entries(totals).map(([categoriaId, valor]) => {
    const category = categoryById(categoriaId);
    return { name: category.label, value: valor, color: category.color };
  });

  if (data.length === 0) {
    return (
      <p className="empty-state">
        O gráfico aparece aqui assim que você cadastrar algum gasto.
      </p>
    );
  }

  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <ul className="chart-legend">
        {data.map((entry) => (
          <li key={entry.name}>
            <span className="chart-legend__dot" style={{ backgroundColor: entry.color }} />
            {entry.name}
            <strong>{currencyFormatter.format(entry.value)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
