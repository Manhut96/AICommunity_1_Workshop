export function settle(rows, customer) {
  let base = 0;
  let eligible = 0;
  const lines = [];
  for (const row of rows) {
    const amount = row.priceCents * row.quantity;
    base += amount;
    if (!row.sale) eligible += amount;
    lines.push({ name: row.name, quantity: row.quantity, unitPriceCents: row.priceCents, amountCents: amount });
  }
  const discount = customer.completedOrders >= 3 ? Math.round(eligible * 0.1) : 0;
  return { lines, subtotalCents: base, discountCents: discount, totalCents: base - discount };
}
