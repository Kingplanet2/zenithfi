import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  Users,
  Package,
  TrendingUp,
  DollarSign,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { formatUsd } from "@/lib/utils";

export default async function AdminOverviewPage() {
  const { userId } = await auth();
  if (!userId || userId !== process.env.ADMIN_USER_ID) {
    redirect("/dashboard");
  }

  // Fetch stats
  const [
    totalUsers,
    totalSelections,
    activeSelections,
    packages,
    recentSelections,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.userPackageSelection.count(),
    prisma.userPackageSelection.count({
      where: {
        status: { in: ["PAYMENT_SENT", "CONFIRMED", "ACTIVE"] },
      },
    }),
    prisma.package.findMany({
      include: {
        _count: { select: { selections: true } },
      },
      orderBy: { minAmountUsd: "asc" },
    }),
    prisma.userPackageSelection.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: true,
        package: true,
      },
    }),
  ]);

  const totalROI = await prisma.userPackageSelection.aggregate({
    _sum: { roiBalance: true },
  });

  const stats = [
    {
      label: "Total Users",
      value: totalUsers.toString(),
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      label: "Total Selections",
      value: totalSelections.toString(),
      icon: Package,
      color: "text-gold",
      bg: "bg-gold/10",
    },
    {
      label: "Active Investments",
      value: activeSelections.toString(),
      icon: TrendingUp,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      label: "Total ROI Paid",
      value: formatUsd(totalROI._sum.roiBalance ?? 0),
      icon: DollarSign,
      color: "text-gold",
      bg: "bg-gold/10",
    },
  ];

  const statusColors: Record<string, string> = {
    PENDING: "text-gold bg-gold/10",
    PAYMENT_SENT: "text-blue-400 bg-blue-400/10",
    CONFIRMED: "text-success bg-success/10",
    ACTIVE: "text-success bg-success/10",
    COMPLETED: "text-muted bg-white/5",
    CANCELLED: "text-danger bg-danger/10",
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold">
          Admin Overview
        </h1>
        <p className="text-muted mt-1 text-sm">
          Manage your CryptoVault platform
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-2xl border border-white/10 bg-navy-card"
          >
            <div
              className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="font-heading font-bold text-2xl text-white">
              {stat.value}
            </p>
            <p className="text-muted text-xs mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Package breakdown */}
        <div className="p-6 rounded-2xl border border-white/10 bg-navy-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold">
              Package Breakdown
            </h2>
            <Link
              href="/admin/packages"
              className="text-gold text-xs hover:underline flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium">{pkg.name}</p>
                  <p className="text-muted text-xs">
                    {formatUsd(pkg.minAmountUsd)} min •{" "}
                    {pkg.returnPercentage}% ROI
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-gold text-sm">
                    {pkg._count.selections}
                  </p>
                  <p className="text-muted text-xs">investors</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="p-6 rounded-2xl border border-white/10 bg-navy-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold">
              Recent Activity
            </h2>
            <Link
              href="/admin/users"
              className="text-gold text-xs hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentSelections.length === 0 ? (
              <p className="text-muted text-sm text-center py-4">
                No activity yet
              </p>
            ) : (
              recentSelections.map((sel) => (
                <div
                  key={sel.id}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {sel.user.email}
                    </p>
                    <p className="text-muted text-xs">
                      {sel.package.name} •{" "}
                      {sel.cryptoType}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      statusColors[sel.status] ??
                      "text-muted bg-white/5"
                    }`}
                  >
                    {sel.status.replace("_", " ")}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}