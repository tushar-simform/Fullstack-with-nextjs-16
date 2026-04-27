//employee get and post routes
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

// GET /api/employees - Get all employees with pagination and search
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const departmentId = searchParams.get("departmentId");
    const include = searchParams.get("include");

    const skip = (page - 1) * limit;

    const where = {
      ...(search && {
        OR: [
          { firstName: { contains: search, mode: "insensitive" as const } },
          { lastName: { contains: search, mode: "insensitive" as const } },
          { email: { contains: search, mode: "insensitive" as const } },
          { position: { contains: search, mode: "insensitive" as const } },
        ],
      }),
      ...(departmentId && { departmentId }),
    };

    const [employees, total] = await Promise.all([
      prisma.employee.findMany({
        where,
        include: {
          department: include === "department",
        },
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: limit,
      }),
      prisma.employee.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: employees,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching employees:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch employees",
      },
      { status: 500 },
    );
  }
}

// POST /api/employees - Create a new employee
export async function POST(request: NextRequest) {
  try {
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

    // Validation
    if (!firstName || !lastName || !email || !position || !departmentId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Missing required fields: firstName, lastName, email, position, departmentId",
        },
        { status: 400 },
      );
    }

    // Check if department exists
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

    const employee = await prisma.employee.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        position,
        salary,
        departmentId,
        ...(hireDate && { hireDate: new Date(hireDate) }),
      },
      include: {
        department: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: employee,
        message: "Employee created successfully",
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    console.error("Error creating employee:", error);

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
          error: "Employee with this email already exists",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create employee",
      },
      { status: 500 },
    );
  }
}
