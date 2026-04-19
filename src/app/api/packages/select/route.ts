import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { addMinutes } from "date-fns";
import { PAYMENT_TIMEOUT_MINUTES } from "@/lib/constants";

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
    const { packageId, cryptoType } = body;

    // Validate inputs
    if (!packageId || !cryptoType) {
      return NextResponse.json(
        { success: false, error: "packageId and cryptoType are required" },
        { status: 400 }
      );
    }

    if (!["BTC", "USDT"].includes(cryptoType)) {
      return NextResponse.json(
        { success: false, error: "cryptoType must be BTC or USDT" },
        { status: 400 }
      );
    }

    // Get the package
    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });

    if (!pkg || !pkg.isActive) {
      return NextResponse.json(
        { success: false, error: "Package not found or inactive" },
        { status: 404 }
      );
    }

    // Check wallet address exists for chosen crypto
    if (cryptoType === "BTC" && !pkg.btcWalletAddress) {
      return NextResponse.json(
        {
          success: false,
          error: "BTC wallet address not configured for this package. Please contact support.",
        },
        { status: 400 }
      );
    }

    if (cryptoType === "USDT" && !pkg.usdtWalletAddress) {
      return NextResponse.json(
        {
          success: false,
          error: "USDT wallet address not configured for this package. Please contact support.",
        },
        { status: 400 }
      );
    }

    // Get or create user in DB
    let user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    // Fallback: create user if webhook hasn't fired yet
    if (!user) {
      const { currentUser } = await import("@clerk/nextjs/server");
      const clerkUser = await currentUser();

      if (!clerkUser) {
        return NextResponse.json(
          { success: false, error: "User not found" },
          { status: 404 }
        );
      }

      user = await prisma.user.create({
        data: {
          clerkId: userId,
          email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
          firstName: clerkUser.firstName,
          lastName: clerkUser.lastName,
          role: "USER",
        },
      });
    }

    // Cancel any existing PENDING selections for this user
    await prisma.userPackageSelection.updateMany({
      where: {
        userId: user.id,
        status: "PENDING",
      },
      data: { status: "CANCELLED" },
    });

    // Create new selection
    const selection = await prisma.userPackageSelection.create({
      data: {
        userId: user.id,
        packageId: pkg.id,
        cryptoType: cryptoType as "BTC" | "USDT",
        status: "PENDING",
        expiresAt: addMinutes(new Date(), PAYMENT_TIMEOUT_MINUTES),
      },
      include: {
        package: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: selection,
    });
  } catch (error) {
    console.error("Package selection error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to select package" },
      { status: 500 }
    );
  }
}