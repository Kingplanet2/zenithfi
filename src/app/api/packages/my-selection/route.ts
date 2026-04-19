import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthenticated" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ success: true, data: null });
    }

    // Get the most recent active selection
    const selection = await prisma.userPackageSelection.findFirst({
      where: {
        userId: user.id,
        status: {
          in: ["PENDING", "PAYMENT_SENT", "CONFIRMED", "ACTIVE"],
        },
      },
      include: {
        package: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      data: selection,
    });
  } catch (error) {
    console.error("Failed to fetch selection:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch selection" },
      { status: 500 }
    );
  }
}