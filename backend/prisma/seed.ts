import dotenv from 'dotenv';

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { hash } from 'argon2';

dotenv.config({
  path: './.env',
  override: true,
});

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('Seed admin credentials are missing');
  }

  const passwordHash = await hash(password);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      firstName: 'John',
      lastName: 'Doe',
      email,
      passwordHash,
      role: 'ADMIN',
      isActive: true,
      mustChangePassword: true,
    },
    select: {
      id: true,
      email: true,
      role: true,
    },
  });
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
