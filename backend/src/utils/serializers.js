function serializeDecimal(value) {
  if (value === null || value === undefined) return value;
  return Number(value);
}

function serializeOrder(order) {
  return {
    ...order,
    total_price: serializeDecimal(order.total_price),
    total: serializeDecimal(order.total),
    items: order.items?.map((item) => ({
      ...item,
      price_per_unit: serializeDecimal(item.price_per_unit),
      unitPrice: serializeDecimal(item.unitPrice),
      total: serializeDecimal(item.total),
    })),
  };
}

function publicUser(user) {
  if (!user) return user;
  const { password_hash, passwordHash, resetPasswordToken, resetTokenExpires, ...safeUser } = user;
  return safeUser;
}

module.exports = { publicUser, serializeOrder };
