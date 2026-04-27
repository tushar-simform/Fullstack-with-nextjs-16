// Use absolute URL for client-side API calls
// For server-side components, use Prisma directly instead
const API_BASE_URL =
  typeof window !== "undefined"
    ? "/api"
    : process.env.NEXTAUTH_URL || "http://localhost:3000/api";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  position: string;
  salary?: number | null;
  hireDate: string;
  departmentId: string;
  department?: Department;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  description?: string | null;
  location?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmployeeData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position: string;
  salary?: number;
  departmentId: string;
  hireDate?: string;
}

export interface UpdateEmployeeData extends Partial<CreateEmployeeData> {}

export interface EmployeesResponse {
  success: boolean;
  data: Employee[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Get all employees with pagination and search
export async function getEmployees(
  page: number = 1,
  limit: number = 10,
  search: string = "",
  departmentId?: string,
): Promise<EmployeesResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...(search && { search }),
    ...(departmentId && { departmentId }),
    include: "department",
  });

  const response = await fetch(`${API_BASE_URL}/employees?${params}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

// Get a single employee by ID
export async function getEmployeeById(id: string): Promise<Employee> {
  const response = await fetch(
    `${API_BASE_URL}/employees/${id}?include=department`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch employee");
  }

  const result = await response.json();
  return result.data;
}

// Create a new employee
export async function createEmployee(
  data: CreateEmployeeData,
): Promise<Employee> {
  const response = await fetch(`${API_BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create employee");
  }

  const result = await response.json();
  return result.data;
}

// Update an existing employee
export async function updateEmployee(
  id: string,
  data: UpdateEmployeeData,
): Promise<Employee> {
  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to update employee");
  }

  const result = await response.json();
  return result.data;
}

// Delete an employee
export async function deleteEmployee(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to delete employee");
  }
}

// Department API functions
export interface CreateDepartmentData {
  name: string;
  description?: string;
  location?: string;
}

export interface UpdateDepartmentData extends Partial<CreateDepartmentData> {}

// Get all departments
export async function getDepartments(
  includeEmployees: boolean = false,
): Promise<Department[]> {
  const params = includeEmployees ? "?include=employees" : "";
  const response = await fetch(`${API_BASE_URL}/departments${params}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch departments");
  }

  const result = await response.json();
  return result.data;
}

// Get a single department by ID
export async function getDepartmentById(
  id: string,
  includeEmployees: boolean = false,
): Promise<Department> {
  const params = includeEmployees ? "?include=employees" : "";
  const response = await fetch(`${API_BASE_URL}/departments/${id}${params}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch department");
  }

  const result = await response.json();
  return result.data;
}

// Create a new department
export async function createDepartment(
  data: CreateDepartmentData,
): Promise<Department> {
  const response = await fetch(`${API_BASE_URL}/departments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create department");
  }

  const result = await response.json();
  return result.data;
}

// Update a department
export async function updateDepartment(
  id: string,
  data: UpdateDepartmentData,
): Promise<Department> {
  const response = await fetch(`${API_BASE_URL}/departments/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to update department");
  }

  const result = await response.json();
  return result.data;
}

// Delete a department
export async function deleteDepartment(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/departments/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to delete department");
  }
}
