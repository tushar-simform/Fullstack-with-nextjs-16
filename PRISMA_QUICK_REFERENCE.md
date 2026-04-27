# Prisma Quick Reference

## Common Queries

### Department Queries

```typescript
import prisma from "@/lib/db";

// Get all departments
const departments = await prisma.department.findMany();

// Get all departments with employee count
const departments = await prisma.department.findMany({
  include: {
    _count: {
      select: { employees: true },
    },
  },
});

// Get department with all employees
const department = await prisma.department.findUnique({
  where: { id: "dept-id" },
  include: {
    employees: true,
  },
});

// Create department
const department = await prisma.department.create({
  data: {
    name: "Engineering",
    description: "Tech team",
    location: "Building A",
  },
});

// Update department
const department = await prisma.department.update({
  where: { id: "dept-id" },
  data: {
    name: "Updated Name",
  },
});

// Delete department (cascades to employees)
await prisma.department.delete({
  where: { id: "dept-id" },
});
```

### Employee Queries

```typescript
// Get all employees with department
const employees = await prisma.employee.findMany({
  include: {
    department: true,
  },
});

// Pagination
const employees = await prisma.employee.findMany({
  skip: (page - 1) * limit,
  take: limit,
  orderBy: {
    createdAt: "desc",
  },
});

// Search across multiple fields
const employees = await prisma.employee.findMany({
  where: {
    OR: [
      { firstName: { contains: search, mode: "insensitive" } },
      { lastName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
    ],
  },
});

// Filter by department
const employees = await prisma.employee.findMany({
  where: {
    departmentId: "dept-id",
  },
});

// Complex filtering
const employees = await prisma.employee.findMany({
  where: {
    AND: [
      { departmentId: "dept-id" },
      { salary: { gte: 50000 } },
      {
        OR: [
          { position: { contains: "Senior" } },
          { position: { contains: "Lead" } },
        ],
      },
    ],
  },
});

// Create employee
const employee = await prisma.employee.create({
  data: {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    position: "Developer",
    departmentId: "dept-id",
  },
  include: {
    department: true,
  },
});

// Update employee
const employee = await prisma.employee.update({
  where: { id: "emp-id" },
  data: {
    position: "Senior Developer",
    salary: 95000,
  },
});

// Delete employee
await prisma.employee.delete({
  where: { id: "emp-id" },
});
```

### Aggregations and Counting

```typescript
// Count employees
const count = await prisma.employee.count();

// Count by department
const count = await prisma.employee.count({
  where: {
    departmentId: "dept-id",
  },
});

// Average salary by department
const avgSalary = await prisma.employee.aggregate({
  where: {
    departmentId: "dept-id",
  },
  _avg: {
    salary: true,
  },
});

// Group by department with counts
const stats = await prisma.employee.groupBy({
  by: ["departmentId"],
  _count: {
    id: true,
  },
  _avg: {
    salary: true,
  },
});
```

### Transactions

```typescript
// Transfer employee to another department
const result = await prisma.$transaction(async (tx) => {
  const employee = await tx.employee.update({
    where: { id: "emp-id" },
    data: {
      departmentId: "new-dept-id",
    },
  });

  // Log the transfer (if you had an audit table)
  // await tx.auditLog.create({ ... });

  return employee;
});

// Create department with employees
const result = await prisma.$transaction(async (tx) => {
  const department = await tx.department.create({
    data: {
      name: "New Department",
      description: "Description",
    },
  });

  const employees = await tx.employee.createMany({
    data: [
      {
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        position: "Manager",
        departmentId: department.id,
      },
      {
        firstName: "Jane",
        lastName: "Smith",
        email: "jane@example.com",
        position: "Developer",
        departmentId: department.id,
      },
    ],
  });

  return { department, employeeCount: employees.count };
});
```

### Raw Queries (when needed)

```typescript
// Raw SQL query
const result = await prisma.$queryRaw`
  SELECT d.name as department_name, COUNT(e.id) as employee_count
  FROM departments d
  LEFT JOIN employees e ON d.id = e."departmentId"
  GROUP BY d.id, d.name
  ORDER BY employee_count DESC
`;

// Parameterized raw query
const result = await prisma.$queryRaw`
  SELECT * FROM employees
  WHERE "departmentId" = ${departmentId}
  AND salary >= ${minSalary}
`;
```

## Useful Prisma CLI Commands

```bash
# Generate Prisma Client
npx prisma generate

# Create a migration
npx prisma migrate dev --name descriptive-name

# Apply migrations in production
npx prisma migrate deploy

# Push schema changes without creating migration
npx prisma db push

# Open Prisma Studio (GUI)
npx prisma studio

# Reset database (dev only - drops all data!)
npx prisma migrate reset

# Pull schema from existing database
npx prisma db pull

# Validate schema
npx prisma validate

# Format schema file
npx prisma format
```

## Best Practices

### 1. Always use the singleton client

```typescript
// ✅ Good
import prisma from "@/lib/db";

// ❌ Bad (creates multiple connections)
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
```

### 2. Include relations selectively

```typescript
// ✅ Good - only when needed
const employee = await prisma.employee.findUnique({
  where: { id },
  include: { department: true },
});

// ❌ Bad - always including can slow queries
const employees = await prisma.employee.findMany({
  include: { department: true }, // only if you need it!
});
```

### 3. Use pagination for large datasets

```typescript
// ✅ Good
const employees = await prisma.employee.findMany({
  skip: (page - 1) * limit,
  take: limit,
});

// ❌ Bad - can load thousands of records
const employees = await prisma.employee.findMany();
```

### 4. Handle errors properly

```typescript
try {
  const employee = await prisma.employee.create({ data });
} catch (error: any) {
  if (error.code === "P2002") {
    // Handle unique constraint violation
    console.error("Email already exists");
  } else if (error.code === "P2025") {
    // Handle record not found
    console.error("Record not found");
  } else {
    // Handle other errors
    console.error("Database error:", error);
  }
}
```

### 5. Use transactions for related operations

```typescript
// ✅ Good - atomic operation
await prisma.$transaction([
  prisma.employee.delete({ where: { id } }),
  prisma.auditLog.create({ data: { action: "DELETED" } }),
]);

// ❌ Bad - can fail partially
await prisma.employee.delete({ where: { id } });
await prisma.auditLog.create({ data: { action: "DELETED" } });
```

## Common Error Codes

- `P2000` - Value too long for column
- `P2001` - Record not found
- `P2002` - Unique constraint violation
- `P2003` - Foreign key constraint failed
- `P2025` - Record to update/delete not found
- `P2034` - Transaction failed due to write conflict

## Performance Tips

1. **Use indexes** - Already defined in schema for foreign keys
2. **Limit fields** - Use `select` instead of returning all fields
3. **Batch operations** - Use `createMany`, `updateMany`, `deleteMany`
4. **Connection pooling** - Managed automatically by Prisma
5. **Query optimization** - Check queries with `log: ["query"]` in dev

## Resources

- [Prisma Docs](https://www.prisma.io/docs)
- [Prisma Examples](https://github.com/prisma/prisma-examples)
- [Prisma Best Practices](https://www.prisma.io/docs/guides/performance-and-optimization)
