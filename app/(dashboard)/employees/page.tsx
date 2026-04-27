import { Suspense } from "react";
import AddEmployeeButton from "./AddEmployeeButton";
import EmployeeTable from "./EmployeeTable";

// This is a Server Component (default in Next.js 16)
// It fetches data on the server and benefits from caching
interface EmployeesPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function EmployeesPage({
  searchParams,
}: EmployeesPageProps) {
  // In Next.js 16, searchParams is a Promise and must be awaited
  const params = await searchParams;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Employees</h1>
        {/* Client Component - handles interactivity */}
        <AddEmployeeButton />
      </div>

      {/* Server Component with Suspense for loading state */}
      <Suspense fallback={<TableSkeleton />}>
        <EmployeeTable searchParams={params} />
      </Suspense>
    </div>
  );
}

// Loading skeleton for better UX
function TableSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-12 bg-gray-200 rounded mb-4"></div>
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded"></div>
        ))}
      </div>
    </div>
  );
}
