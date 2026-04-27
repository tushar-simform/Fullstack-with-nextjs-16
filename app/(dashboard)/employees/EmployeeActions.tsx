"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteEmployee } from "@/lib/api/employees";

// Simple employee type for table display
interface Employee {
  id: string;
  name: string;
  department: string;
}

interface EmployeeActionsProps {
  employee: Employee;
}

export default function EmployeeActions({ employee }: EmployeeActionsProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${employee.name}?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteEmployee(employee.id);
      router.refresh();
    } catch {
      alert("Failed to delete employee");
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex gap-2">
      {/* Edit functionality disabled - needs AddEmployeeModal update for new schema */}
      {/* <button
        className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
      >
        Edit
      </button> */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
