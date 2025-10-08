import { PrismaClient, Role } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {

  // Seed Admin
  await prisma.user.upsert({
    where: { email: "admin@corp.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@corp.com",
      password: "admin123",
      role: Role.ADMIN, // 👈 enum value
      department: "Management",
      title: "System Administrator",
    },
  })

  // Seed Employee
  await prisma.user.upsert({
    where: { email: "user@corp.com" },
    update: {},
    create: {
      name: "Normal User",
      email: "user@corp.com",
      password: "user123",
      role: Role.EMPLOYEE, // 👈 enum value
      department: "General",
      title: "Staff",
    },
  })
}

main()
  .then(async () => {
    console.log("✅ Seeded Admin and Employee test accounts.")
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error("❌ Seeding failed:", e)
    await prisma.$disconnect()
    process.exit(1)
  })
