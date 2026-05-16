import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  // Users
  const client = await prisma.user.upsert({
    where: { email: 'client@avenir.fr' },
    update: {},
    create: {
      email: 'client@avenir.fr',
      password,
      firstName: 'Jean',
      lastName: 'Dupont',
      role: 'USER',
    },
  });

  const advisor = await prisma.user.upsert({
    where: { email: 'advisor@avenir.fr' },
    update: {},
    create: {
      email: 'advisor@avenir.fr',
      password,
      firstName: 'Marie',
      lastName: 'Curie',
      role: 'MODERATOR',
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@avenir.fr' },
    update: {},
    create: {
      email: 'admin@avenir.fr',
      password,
      firstName: 'Directeur',
      lastName: 'Avenir',
      role: 'ADMIN',
    },
  });

  // Initial News
  await prisma.news.create({
    data: {
      title: 'Bienvenue chez AVENIR',
      content: 'Votre nouvelle banque en ligne est maintenant disponible.',
      authorId: admin.id,
    },
  });

  console.log({ client, advisor, admin });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
