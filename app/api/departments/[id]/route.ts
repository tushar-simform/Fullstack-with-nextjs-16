import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET /api/departments/:id - Get a single department
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const searchParams = request.nextUrl.searchParams;
    const include = searchParams.get("include");

    const department = await prisma.department.findUnique({
      where: { id },
      include: {
        employees: include === "employees",
      },
    });

    if (!department) {
      return NextResponse.json(
        {
          success: false,
          error: "Department not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: department,
    });
  } catch (error) {
    console.error("Error fetching department:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch department",
      },
      { status: 500 },
    );
  }
}

// PUT /api/departments/:id - Update a department
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { name, description, location } = body;

    const department = await prisma.department.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(location !== undefined && { location }),
      },
    });

    return NextResponse.json({
      success: true,
      data: department,
      message: "Department updated successfully",
    });
  } catch (error: unknown) {
    console.error("Error updating department:", error);

    // Check if it's a Prisma error with code property
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2025") {
        return NextResponse.json(
          {
            success: false,
            error: "Department not found",
          },
          { status: 404 },
        );
      }

      if (error.code === "P2002") {
        return NextResponse.json(
          {
            success: false,
            error: "Department with this name already exists",
          },
          { status: 409 },
        );
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update department",
      },
      { status: 500 },
    );
  }
}

// DELETE /api/departments/:id - Delete a department
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    await prisma.department.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Department deleted successfully",
    });
  } catch (error: unknown) {
    console.error("Error deleting department:", error);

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
          error: "Department not found",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete department",
      },
      { status: 500 },
    );
  }
}
