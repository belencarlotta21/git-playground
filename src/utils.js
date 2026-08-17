// Utility helpers — edit this file during exercises.

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function calculateTax(subtotal, rate = 0.09) {
  return subtotal * rate;
}

function formatOrder(item, quantity, price) {
  return `${quantity}x ${item} — ${formatPrice(price * quantity)}`;
}
