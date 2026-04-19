import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  ArrowRight,
  Package,
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import { formatUsd } from "@/lib/utils";

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const clerkUser = await currentUser();
  const firstName = clerkUser?.firstName ?? "Investor";

  // Fetch user's active selection from DB
  let activeSelection = null;
  try {
    const dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (dbUser) {
      activeSelection = await prisma.userPackageSelection.findFirst({
        where: {
          userId: dbUser.id,
          status: { in: ["PENDING", "PAYMENT_SENT", "CONFIRMED", "ACTIVE"] },
        },
        include: { package: true },
        orderBy: { createdAt: "desc" },
      });
    }
  } catch (error) {
    console.error("Failed to fetch active selection:", error);
  }

  const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
    PENDING: {
      label: "Awaiting Payment",
      color: "text-gold",
      icon: Clock,
    },
    PAYMENT_SENT: {
      label: "Payment Sent — Verifying",
      color: "text-blue-400",
      icon: Clock,
    },
    CONFIRMED: {
      label: "Payment Confirmed",
      color: "text-success",
      icon: CheckCircle,
    },
    ACTIVE: {
      label: "Investment Active",
      color: "text-success",
      icon: TrendingUp,
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Welcome */}
      <div className="mb-10">
        <p className="text-muted text-sm font-medium mb-1">Welcome back 👋</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold">
          Hello, {firstName}
        </h1>
        <p className="text-muted mt-2 text-sm">
          Your CryptoVault investment hub.
        </p>
      </div>

      {/* Active investment card */}
      {activeSelection ? (
        <div className="mb-10 p-6 rounded-2xl border border-gold/20 bg-gold/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-gold text-xs font-semibold uppercase tracking-wider mb-1">
                  Active Investment
                </p>
                <h2 className="font-heading text-2xl font-bold">
                  {activeSelection.package.name} Package
                </h2>
              </div>
              {(() => {
                const status =
                  statusConfig[activeSelection.status] ??
                  statusConfig.PENDING;
                const StatusIcon = status.icon;
                return (
                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium ${status.color}`}
                  >
                    <StatusIcon className="w-4 h-4" />
                    {status.label}
                  </div>
                );
              })()}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                {
                  label: "Min. Investment",
                  value: formatUsd(activeSelection.package.minAmountUsd),
                },
                {
                  label: "Expected Return",
                  value: `+${activeSelection.package.returnPercentage}%`,
                  highlight: true,
                },
                {
                  label: "Duration",
                  value: `${activeSelection.package.durationDays} days`,
                },
                {
                  label: "ROI Balance",
                  value: formatUsd(activeSelection.roiBalance),
                  highlight: true,
                },
              ].map(({ label, value, highlight }) => (
                <div key={label} className="bg-white/5 rounded-xl p-3">
                  <p className="text-muted text-xs mb-1">{label}</p>
                  <p
                    className={`font-mono font-bold text-lg ${
                      highlight ? "text-success" : "text-white"
                    }`}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/wallet"
                className="flex items-center gap-2 bg-gold text-navy font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-gold-light transition-all hover:scale-105"
              >
                View Wallet <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/confirmation"
                className="flex items-center gap-2 border border-white/10 text-white px-5 py-2.5 rounded-full text-sm hover:border-white/20 transition-all"
              >
                Confirmation Details
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {/* Quick action cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        {[
          {
            icon: Package,
            label: "Browse Packages",
            description: "View all 5 investment tiers",
            href: "/packages",
            color: "text-gold",
            bg: "bg-gold/10",
          },
          {
            icon: Wallet,
            label: "My Wallet",
            description: "View your assigned wallet address",
            href: "/wallet",
            color: "text-blue-400",
            bg: "bg-blue-400/10",
          },
          {
            icon: TrendingUp,
            label: "My Returns",
            description: "Track your live ROI balance",
            href: "/confirmation",
            color: "text-success",
            bg: "bg-success/10",
          },
        ].map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group p-6 rounded-2xl border border-white/10 bg-navy-card hover:border-gold/20 hover:shadow-card-hover transition-all duration-200 hover:-translate-y-1"
          >
            <div
              className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-4`}
            >
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
            <h3 className="font-heading font-semibold text-base mb-1">
              {card.label}
            </h3>
            <p className="text-muted text-sm">{card.description}</p>
            <div className="flex items-center gap-1 text-gold text-xs font-medium mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Go <ArrowRight className="w-3 h-3" />
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state — only if no active selection */}
      {!activeSelection && (
        <div className="rounded-2xl border border-dashed border-white/10 bg-navy-card/50 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gold" />
          </div>
          <h3 className="font-heading text-xl font-semibold mb-2">
            No Active Investment
          </h3>
          <p className="text-muted text-sm max-w-sm mx-auto mb-6">
            You haven&apos;t selected an investment package yet. Browse our packages
            and start growing your crypto today.
          </p>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 bg-gold text-navy font-semibold px-6 py-3 rounded-full hover:bg-gold-light transition-all duration-200 hover:scale-105 text-sm"
          >
            Browse Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
}