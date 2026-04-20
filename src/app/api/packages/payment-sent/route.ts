import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthenticated" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { selectionId, amountUsd } = body;

    if (!selectionId) {
      return NextResponse.json(
        { success: false, error: "selectionId is required" },
        { status: 400 }
      );
    }

    // Get user from DB
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    // Find the selection and verify it belongs to this user
    const selection = await prisma.userPackageSelection.findFirst({
      where: {
        id: selectionId,
        userId: user.id,
        status: "PENDING",
      },
    });

    if (!selection) {
      return NextResponse.json(
        { success: false, error: "Selection not found or already processed" },
        { status: 404 }
      );
    }

    // Check if expired
    if (selection.expiresAt && new Date() > selection.expiresAt) {
      await prisma.userPackageSelection.update({
        where: { id: selectionId },
        data: { status: "CANCELLED" },
      });

      return NextResponse.json(
        { success: false, error: "Payment window has expired" },
        { status: 400 }
      );
    }

    // Update selection to PAYMENT_SENT
    const updated = await prisma.userPackageSelection.update({
      where: { id: selectionId },
      data: {
        status: "PAYMENT_SENT",
        paymentSentAt: new Date(),
        amountUsd: amountUsd ?? 0,
      },
      include: { package: true },
    });

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error("Payment sent error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update payment status" },
      { status: 500 }
    );
  }
}