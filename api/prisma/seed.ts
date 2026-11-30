import { PrismaClient, UserRole } from '../generated/prisma/index.js';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const users = [
    {
      email: 'client1@test.local',
      name: 'Client 1',
      role: UserRole.client,
      chatEnabled: true,
    },
    {
      email: 'client2@test.local',
      name: 'Client 2',
      role: UserRole.client,
      chatEnabled: false,
    },
    {
      email: 'admin@test.local',
      name: 'Admin',
      role: UserRole.admin,
      chatEnabled: false,
    },
  ];

  for (const user of users) {
    const passwordHash = await bcrypt.hash('test1234', 12);
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: { ...user, passwordHash },
    });
  }

  console.log('Test users seeded; existing users were left unchanged.');
}

main()
  .catch((error: unknown) => {
    console.error('Failed to seed test users:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
