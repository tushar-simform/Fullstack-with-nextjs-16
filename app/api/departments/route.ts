import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

// GET /api/departments - Get all departments
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const include = searchParams.get("include");

    const departments = await prisma.department.findMany({
      include: {
        employees: include === "employees",
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      data: departments,
      count: departments.length,
    });
  } catch (error) {
    console.error("Error fetching departments:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch departments",
      },
      { status: 500 },
    );
  }
}

// POST /api/departments - Create a new department
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, location } = body;

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          error: "Department name is required",
        },
        { status: 400 },
      );
    }

    const department = await prisma.department.create({
      data: {
        name,
        description,
        location,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: department,
        message: "Department created successfully",
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    console.error("Error creating department:", error);

    // Check if it's a Prisma error with code property
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Department with this name already exists",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create department",
      },
      { status: 500 },
    );
  }
}
