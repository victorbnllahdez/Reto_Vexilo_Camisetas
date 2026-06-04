const { PrismaClient } = require("@prisma/client");
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });

const prisma = new PrismaClient();

async function main() {
  const email = "a29312@svalero.com";
  const updated = await prisma.user.updateMany({
    where: { email },
    data: { role: "WORKER" },
  });
  if (updated.count === 0) {
    console.log(`No user found with email: ${email}`);
  } else {
    console.log(`Role updated to WORKER for: ${email}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => { console.error(e); prisma.$disconnect(); process.exit(1); });
