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

    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        selections: {
          include: { package: true },
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });

    return NextResponse.json({ success: true, data: users });
  } catch (error) {
    console.error("Admin users error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch users" },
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
    const { selectionId, roiBalance, status } = body;

    if (!selectionId) {
      return NextResponse.json(
        { success: false, error: "selectionId required" },
        { status: 400 }
      );
    }

    // Get old value for audit log
    const oldSelection = await prisma.userPackageSelection.findUnique({
      where: { id: selectionId },
    });

    const updated = await prisma.userPackageSelection.update({
      where: { id: selectionId },
      data: {
        ...(roiBalance !== undefined && { roiBalance }),
        ...(status && { status }),
        ...(status === "CONFIRMED" && {
          confirmedAt: new Date(),
        }),
      },
      include: { package: true, user: true },
    });

    // Log admin action
    await prisma.adminAuditLog.create({
      data: {
        adminId: userId,
        action: "UPDATE_ROI",
        targetType: "selection",
        targetId: selectionId,
        oldValue: {
          roiBalance: oldSelection?.roiBalance,
          status: oldSelection?.status,
        },
        newValue: { roiBalance, status },
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Admin update ROI error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update ROI" },
      { status: 500 }
    );
  }
}