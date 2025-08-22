import { PrismaClient } from "@prisma/client";
import sampleData from "./sample-data";

async function main() {
  const prisma = new PrismaClient();
  await prisma.user.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.invoice.deleteMany();

  await prisma.user.createMany({
    data: sampleData.users,
  });
  await prisma.customer.createMany({
    data: sampleData.customers,
  });

  console.log("Database seeded successfully!");
}

main();