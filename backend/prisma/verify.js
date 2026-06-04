const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const [countries, users, designs, orders, reviews] = await Promise.all([
    prisma.country.count(),
    prisma.user.count(),
    prisma.design.count(),
    prisma.order.count(),
    prisma.review.count(),
  ]);

  console.log(JSON.stringify({ countries, users, designs, orders, reviews }, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
