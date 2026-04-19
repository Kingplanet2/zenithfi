import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { User } from "@prisma/client";

/**
 * Returns the current user's database record.
 * Throws if unauthenticated.
 */
export async function getCurrentUser(): Promise<User> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthenticated");
  }

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) {
    throw new Error("User not found in database");
  }

  return user;
}

/**
 * Returns true if the current user is an admin.
 */
export async function isAdmin(): Promise<boolean> {
  try {
    const { userId } = await auth();
    return userId === process.env.ADMIN_USER_ID;
  } catch {
    return false;
  }
}