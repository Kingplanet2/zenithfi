import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

function isAdmin(userId: string) {
  return userId === process.env.ADMIN_USER_ID;
}

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId || !isAdmin(userId)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    const packages = await prisma.package.findMany({
      orderBy: { minAmountUsd: "asc" },
      include: {
        _count: { select: { selections: true } },
      },
    });

    return NextResponse.json({ success: true, data: packages });
  } catch (error) {
    console.error("Admin packages error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch packages" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId || !isAdmin(userId)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const {
      id,
      name,
      minAmountUsd,
      returnPercentage,
      durationDays,
      isActive,
    } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Package ID required" },
        { status: 400 }
      );
    }

    const updated = await prisma.package.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(minAmountUsd !== undefined && { minAmountUsd }),
        ...(returnPercentage !== undefined && { returnPercentage }),
        ...(durationDays !== undefined && { durationDays }),
        ...(isActive !== undefined && { isActive }),
      },
    });

    // Log admin action
    await prisma.adminAuditLog.create({
      data: {
        adminId: userId,
        action: "UPDATE_PACKAGE",
        targetType: "package",
        targetId: id,
        newValue: body,
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Admin update package error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update package" },
      { status: 500 }
    );
  }
}