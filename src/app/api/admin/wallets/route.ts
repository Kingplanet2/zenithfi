import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

function isAdmin(userId: string) {
  return userId === process.env.ADMIN_USER_ID;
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
    const { id, btcWalletAddress, usdtWalletAddress } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Package ID required" },
        { status: 400 }
      );
    }

    const updated = await prisma.package.update({
      where: { id },
      data: {
        ...(btcWalletAddress !== undefined && { btcWalletAddress }),
        ...(usdtWalletAddress !== undefined && { usdtWalletAddress }),
      },
    });

    // Log admin action
    await prisma.adminAuditLog.create({
      data: {
        adminId: userId,
        action: "UPDATE_WALLET",
        targetType: "package",
        targetId: id,
        newValue: {
          btcWalletAddress,
          usdtWalletAddress,
        },
      },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Admin update wallet error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update wallet address" },
      { status: 500 }
    );
  }
}