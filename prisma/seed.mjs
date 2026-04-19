import { PrismaClient } from '../src/generated/prisma/index.js'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  const packages = [
    {
      tier: 'STARTER',
      name: 'Starter',
      minAmountUsd: 100,
      returnPercentage: 10,
      durationDays: 7,
    },
    {
      tier: 'BASIC',
      name: 'Basic',
      minAmountUsd: 500,
      returnPercentage: 20,
      durationDays: 14,
    },
    {
      tier: 'STANDARD',
      name: 'Standard',
      minAmountUsd: 1000,
      returnPercentage: 35,
      durationDays: 30,
    },
    {
      tier: 'PREMIUM',
      name: 'Premium',
      minAmountUsd: 5000,
      returnPercentage: 50,
      durationDays: 60,
    },
    {
      tier: 'ELITE',
      name: 'Elite',
      minAmountUsd: 10000,
      returnPercentage: 100,
      durationDays: 90,
    },
  ]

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
    })
    console.log(`  ✅ Upserted package: ${pkg.name}`)
  }

  console.log('✅ Seed complete.')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })