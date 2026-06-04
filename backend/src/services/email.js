async function sendOrderConfirmation(order, customer) {
  const to = customer?.email || order.shippingAddress?.email || order.shipping_address?.email;
  if (!to) return { sent: false, reason: "missing-recipient" };

  const subject = `World Kit Atelier order ${order.id}`;
  const items = order.items
    .map((item) => `<li>${item.quantity}x ${item.design.name} · ${item.size} · ${item.material}</li>`)
    .join("");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#111">
      <h1>Order confirmed</h1>
      <p>Thanks for designing with World Kit Atelier. Your order is now confirmed.</p>
      <p><strong>Order number:</strong> ${order.id}</p>
      <p><strong>Total:</strong> €${Number(order.total || order.total_price || 0).toFixed(2)}</p>
      <ul>${items}</ul>
    </div>
  `;

  if (!process.env.RESEND_API_KEY) {
    console.log(`[email:demo] ${subject} -> ${to}`);
    return { sent: false, reason: "missing-resend-api-key" };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "World Kit Atelier <orders@example.com>",
      to,
      subject,
      html,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("Resend email failed", payload);
    return { sent: false, reason: payload.message || "resend-error" };
  }

  return { sent: true, id: payload.id };
}

module.exports = { sendOrderConfirmation };
