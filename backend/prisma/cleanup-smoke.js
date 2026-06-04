const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.$executeRawUnsafe(
    'DELETE FROM order_items WHERE "orderId" IN (SELECT id FROM orders WHERE "shippingAddress"->>\'email\' LIKE \'smoke+%@example.com\')'
  );
  await prisma.$executeRawUnsafe('DELETE FROM orders WHERE "shippingAddress"->>\'email\' LIKE \'smoke+%@example.com\'');
  await prisma.$executeRawUnsafe("DELETE FROM designs WHERE name LIKE '%Smoke Kit%'");
  await prisma.user.deleteMany({ where: { email: { startsWith: "smoke+" } } });
  console.log("smoke data removed");
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
