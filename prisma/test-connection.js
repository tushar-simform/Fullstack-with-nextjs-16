const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function test() {
  try {
    console.log("Testing database connection...");
    const count = await prisma.department.count();
    console.log(`✅ Connection successful! Department count: ${count}`);
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

test();
