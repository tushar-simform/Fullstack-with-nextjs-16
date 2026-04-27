import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["error"],
});

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data (optional - comment out if you want to keep existing data)
  await prisma.employee.deleteMany();
  await prisma.department.deleteMany();

  // Create Departments
  const engineering = await prisma.department.create({
    data: {
      name: "Engineering",
      description: "Software Development and Engineering Team",
      location: "Building A, Floor 3",
    },
  });

  const hr = await prisma.department.create({
    data: {
      name: "Human Resources",
      description: "HR and Recruitment Team",
      location: "Building B, Floor 1",
    },
  });

  const sales = await prisma.department.create({
    data: {
      name: "Sales",
      description: "Sales and Business Development",
      location: "Building A, Floor 2",
    },
  });

  const marketing = await prisma.department.create({
    data: {
      name: "Marketing",
      description: "Marketing and Brand Management",
      location: "Building B, Floor 2",
    },
  });

  console.log("✅ Created departments");

  // Create Employees
  const employees = await prisma.employee.createMany({
    data: [
      // Engineering Team
      {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@company.com",
        phone: "+1-555-0101",
        position: "Senior Software Engineer",
        salary: 120000,
        departmentId: engineering.id,
        hireDate: new Date("2022-01-15"),
      },
      {
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.smith@company.com",
        phone: "+1-555-0102",
        position: "Full Stack Developer",
        salary: 95000,
        departmentId: engineering.id,
        hireDate: new Date("2022-03-20"),
      },
      {
        firstName: "Mike",
        lastName: "Johnson",
        email: "mike.johnson@company.com",
        phone: "+1-555-0103",
        position: "DevOps Engineer",
        salary: 110000,
        departmentId: engineering.id,
        hireDate: new Date("2021-11-10"),
      },
      {
        firstName: "Sarah",
        lastName: "Williams",
        email: "sarah.williams@company.com",
        phone: "+1-555-0104",
        position: "Frontend Developer",
        salary: 85000,
        departmentId: engineering.id,
        hireDate: new Date("2023-02-01"),
      },

      // HR Team
      {
        firstName: "Emily",
        lastName: "Brown",
        email: "emily.brown@company.com",
        phone: "+1-555-0201",
        position: "HR Manager",
        salary: 90000,
        departmentId: hr.id,
        hireDate: new Date("2020-05-15"),
      },
      {
        firstName: "David",
        lastName: "Lee",
        email: "david.lee@company.com",
        phone: "+1-555-0202",
        position: "Recruiter",
        salary: 65000,
        departmentId: hr.id,
        hireDate: new Date("2022-08-01"),
      },

      // Sales Team
      {
        firstName: "Robert",
        lastName: "Taylor",
        email: "robert.taylor@company.com",
        phone: "+1-555-0301",
        position: "Sales Manager",
        salary: 95000,
        departmentId: sales.id,
        hireDate: new Date("2021-03-10"),
      },
      {
        firstName: "Lisa",
        lastName: "Anderson",
        email: "lisa.anderson@company.com",
        phone: "+1-555-0302",
        position: "Sales Representative",
        salary: 70000,
        departmentId: sales.id,
        hireDate: new Date("2022-06-15"),
      },
      {
        firstName: "James",
        lastName: "Wilson",
        email: "james.wilson@company.com",
        phone: "+1-555-0303",
        position: "Account Executive",
        salary: 75000,
        departmentId: sales.id,
        hireDate: new Date("2023-01-20"),
      },

      // Marketing Team
      {
        firstName: "Amanda",
        lastName: "Martinez",
        email: "amanda.martinez@company.com",
        phone: "+1-555-0401",
        position: "Marketing Manager",
        salary: 88000,
        departmentId: marketing.id,
        hireDate: new Date("2021-09-01"),
      },
      {
        firstName: "Chris",
        lastName: "Garcia",
        email: "chris.garcia@company.com",
        phone: "+1-555-0402",
        position: "Content Specialist",
        salary: 62000,
        departmentId: marketing.id,
        hireDate: new Date("2022-11-15"),
      },
      {
        firstName: "Michelle",
        lastName: "Rodriguez",
        email: "michelle.rodriguez@company.com",
        phone: "+1-555-0403",
        position: "Social Media Manager",
        salary: 68000,
        departmentId: marketing.id,
        hireDate: new Date("2023-03-01"),
      },
    ],
  });

  console.log(`✅ Created ${employees.count} employees`);
  console.log("🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
