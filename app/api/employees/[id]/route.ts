import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET /api/employees/:id - Get a single employee
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const searchParams = request.nextUrl.searchParams;
    const include = searchParams.get("include");

    const employee = await prisma.employee.findUnique({
      where: { id },
      include: {
        department: include === "department",
      },
    });

    if (!employee) {
      return NextResponse.json(
        {
          success: false,
          error: "Employee not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: employee,
    });
  } catch (error) {
    console.error("Error fetching employee:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch employee",
      },
      { status: 500 },
    );
  }
}

// PUT /api/employees/:id - Update an employee
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      position,
      salary,
      departmentId,
      hireDate,
    } = body;

    // If departmentId is being updated, check if it exists
    if (departmentId) {
      const departmentExists = await prisma.department.findUnique({
        where: { id: departmentId },
      });

      if (!departmentExists) {
        return NextResponse.json(
          {
            success: false,
            error: "Department not found",
          },
          { status: 404 },
        );
      }
    }

    const employee = await prisma.employee.update({
      where: { id },
      data: {
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        ...(email && { email }),
        ...(phone !== undefined && { phone }),
        ...(position && { position }),
        ...(salary !== undefined && { salary }),
        ...(departmentId && { departmentId }),
        ...(hireDate && { hireDate: new Date(hireDate) }),
      },
      include: {
        department: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: employee,
      message: "Employee updated successfully",
    });
  } catch (error: unknown) {
    console.error("Error updating employee:", error);

    // Check if it's a Prisma error with code property
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2025") {
        return NextResponse.json(
          {
            success: false,
            error: "Employee not found",
          },
          { status: 404 },
        );
      }

      if (error.code === "P2002") {
        return NextResponse.json(
          {
            success: false,
            error: "Employee with this email already exists",
          },
          { status: 409 },
        );
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update employee",
      },
      { status: 500 },
    );
  }
}

// DELETE /api/employees/:id - Delete an employee
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    await prisma.employee.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Employee deleted successfully",
    });
  } catch (error: unknown) {
    console.error("Error deleting employee:", error);

    // Check if it's a Prisma error with code property
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2025"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Employee not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete employee",
      },
      { status: 500 },
    );
  }
}
