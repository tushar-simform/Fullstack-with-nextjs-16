import prisma from "@/lib/db";
import EmployeeActions from "./EmployeeActions";
import Pagination from "./Pagination";

interface EmployeeTableProps {
  searchParams: { page?: string };
}

export default async function EmployeeTable({
  searchParams,
}: EmployeeTableProps) {
  const page = Number(searchParams.page) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  // Fetch directly from database in server component
  const [employees, total] = await Promise.all([
    prisma.employee.findMany({
      include: {
        department: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),
    prisma.employee.count(),
  ]);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b">
                Department
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                  No employees found
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {employee.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {employee.firstName} {employee.lastName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {employee.department.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {/* Client Component for interactive actions */}
                    <EmployeeActions
                      employee={{
                        id: employee.id,
                        name: `${employee.firstName} ${employee.lastName}`,
                        department: employee.department.name,
                      }}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Client Component for pagination */}
      <Pagination currentPage={page} totalItems={total} itemsPerPage={limit} />
    </div>
  );
}
