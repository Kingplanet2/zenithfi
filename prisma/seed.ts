import { config } from "dotenv";
config({ path: '.env.local' });
import { PrismaClient, Tier } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

console.log('CWD:', process.cwd());
console.log('DATABASE_URL:', process.env.DATABASE_URL);

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? 'file:./dev.db',
});

const prisma = new PrismaClient({
  adapter,
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

async function main() {
  console.log("🌱 Seeding database...");

  const result = await prisma.$queryRaw`SELECT name FROM sqlite_master WHERE type='table'`;
  console.log('Tables:', result);

  // Upsert all 5 default packages
  // Using upsert so re-running seed never duplicates data
  const packages = [
    {
      tier: Tier.STARTER,
      name: "Starter",
      minAmountUsd: 100,
      returnPercentage: 10,
      durationDays: 7,
    },
    {
      tier: Tier.BASIC,
      name: "Basic",
      minAmountUsd: 500,
      returnPercentage: 20,
      durationDays: 14,
    },
    {
      tier: Tier.STANDARD,
      name: "Standard",
      minAmountUsd: 1000,
      returnPercentage: 35,
      durationDays: 30,
    },
    {
      tier: Tier.PREMIUM,
      name: "Premium",
      minAmountUsd: 5000,
      returnPercentage: 50,
      durationDays: 60,
    },
    {
      tier: Tier.ELITE,
      name: "Elite",
      minAmountUsd: 10000,
      returnPercentage: 100,
      durationDays: 90,
    },
  ];

  for (const pkg of packages) {
    await prisma.package.upsert({
      where: { tier: pkg.tier },
      update: {
        name: pkg.name,
        minAmountUsd: pkg.minAmountUsd,
        returnPercentage: pkg.returnPercentage,
        durationDays: pkg.durationDays,
      },
      create: {
        ...pkg,
        isActive: true,
      },
    });
    console.log(`  ✅ Upserted package: ${pkg.name}`);
  }

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });