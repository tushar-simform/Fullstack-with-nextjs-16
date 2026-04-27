# Database Setup Guide

This guide will help you set up PostgreSQL and run the Prisma migrations for your Next.js 16 fullstack application.

## Prerequisites

- PostgreSQL installed on your localhost
- Node.js and npm installed

## Step 1: Install PostgreSQL (if not already installed)

### On Ubuntu/Debian:

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

### On macOS:

```bash
brew install postgresql@15
brew services start postgresql@15
```

### On Windows:

Download and install from: https://www.postgresql.org/download/windows/

## Step 2: Start PostgreSQL Service

### On Ubuntu/Debian:

```bash
sudo service postgresql start
```

### On macOS:

```bash
brew services start postgresql@15
```

### On Windows:

PostgreSQL service starts automatically after installation.

## Step 3: Create Database User and Database

Connect to PostgreSQL:

```bash
sudo -u postgres psql
```

Or if you're using your own user:

```bash
psql postgres
```

Then run these SQL commands:

```sql
-- Create a password for postgres user (if needed)
ALTER USER postgres WITH PASSWORD 'postgres';

-- Create the database
CREATE DATABASE nextjs_employees;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE nextjs_employees TO postgres;

-- Exit psql
\q
```

## Step 4: Update Environment Variables

The `.env` file has been created with default credentials. Update it if your PostgreSQL setup is different:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nextjs_employees?schema=public"
```

**Format explanation:**

```
postgresql://[user]:[password]@[host]:[port]/[database]?schema=public
```

## Step 5: Run Prisma Migrations

Generate Prisma Client and run migrations:

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations to create tables
npx prisma migrate dev --name init
```

This will:

- Create the `departments` and `employees` tables
- Set up the relationship between them
- Generate migration files in `prisma/migrations/`

## Step 6: (Optional) Seed Initial Data

You can use Prisma Studio to add initial data:

```bash
npx prisma studio
```

This will open a browser interface where you can:

1. Add departments first
2. Then add employees linked to those departments

## Database Schema

### Departments Table

- `id` (String, Primary Key)
- `name` (String, Unique)
- `description` (String, Optional)
- `location` (String, Optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Employees Table

- `id` (String, Primary Key)
- `firstName` (String)
- `lastName` (String)
- `email` (String, Unique)
- `phone` (String, Optional)
- `position` (String)
- `salary` (Float, Optional)
- `hireDate` (DateTime)
- `departmentId` (String, Foreign Key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## API Endpoints

### Departments

- `GET /api/departments` - Get all departments
- `GET /api/departments/:id` - Get single department
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Employees

- `GET /api/employees` - Get all employees (with pagination and search)
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Query Parameters

**For GET /api/employees:**

- `page` - Page number (default: 1)
- `limit` - Results per page (default: 10)
- `search` - Search in firstName, lastName, email, position
- `departmentId` - Filter by department
- `include` - Include related data (e.g., `include=department`)

**For GET /api/departments:**

- `include` - Include related data (e.g., `include=employees`)

## Testing the API

You can test the API using curl or any API client:

### Create a Department

```bash
curl -X POST http://localhost:3000/api/departments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Engineering",
    "description": "Software Development Team",
    "location": "Building A"
  }'
```

### Get All Departments

```bash
curl http://localhost:3000/api/departments
```

### Create an Employee

```bash
curl -X POST http://localhost:3000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "position": "Senior Developer",
    "salary": 85000,
    "departmentId": "YOUR_DEPARTMENT_ID_HERE"
  }'
```

### Get Employees with Pagination and Search

```bash
curl "http://localhost:3000/api/employees?page=1&limit=10&search=john&include=department"
```

## Troubleshooting

### Connection Issues

- Ensure PostgreSQL is running: `sudo service postgresql status`
- Check if port 5432 is available: `sudo lsof -i :5432`
- Verify credentials in `.env` file

### Migration Errors

- Drop and recreate database if needed:
  ```sql
  DROP DATABASE nextjs_employees;
  CREATE DATABASE nextjs_employees;
  ```
- Then run migrations again: `npx prisma migrate dev`

### Reset Database (Development Only)

```bash
npx prisma migrate reset
```

This will drop the database, recreate it, and run all migrations.

## Next Steps

1. Start your development server: `npm run dev`
2. Test the API endpoints using the examples above
3. Build your frontend components to interact with these APIs
4. Use the functions in `lib/api/employees.ts` for client-side API calls

## Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js 16 Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
