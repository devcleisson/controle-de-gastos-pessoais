// Categorias fixas de gastos. Cada uma tem uma cor própria, usada tanto
// nas etiquetas quanto no gráfico de pizza.
export const CATEGORIES = [
  { id: "alimentacao", label: "Alimentação", color: "#3C7A69" },
  { id: "transporte", label: "Transporte", color: "#C98A2C" },
  { id: "moradia", label: "Moradia", color: "#6B5B95" },
  { id: "lazer", label: "Lazer", color: "#4C8FBD" },
  { id: "saude", label: "Saúde", color: "#B23A3A" },
  { id: "educacao", label: "Educação", color: "#2F5D50" },
  { id: "outros", label: "Outros", color: "#8A8477" },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}
