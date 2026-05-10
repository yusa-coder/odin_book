// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const { faker } = require('@faker-js/faker');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.post.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create demo user
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@odinbook.com',
      username: 'demo_user',
      password: hashedPassword,
      profile: {
        create: {
          displayName: 'Demo User',
          bio: 'This is the demo account. Feel free to explore!',
          avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=demo`,
          location: 'The Internet',
          website: 'https://odinbook.com',
        },
      },
    },
  });

  // Create 15 fake users
  const users = [demoUser];
  for (let i = 0; i < 15; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const username = faker.internet.userName({ firstName, lastName }).toLowerCase().replace(/[^a-z0-9_]/g, '_');

    const user = await prisma.user.create({
      data: {
        email: faker.internet.email({ firstName, lastName }),
        username: `${username}_${i}`,
        password: hashedPassword,
        profile: {
          create: {
            displayName: `${firstName} ${lastName}`,
            bio: faker.lorem.sentence(),
            avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}${i}`,
            location: faker.location.city(),
            website: faker.internet.url(),
          },
        },
      },
    });
    users.push(user);
  }

  // Create posts
  const posts = [];
  for (const user of users) {
    const numPosts = faker.number.int({ min: 2, max: 6 });
    for (let i = 0; i < numPosts; i++) {
      const post = await prisma.post.create({
        data: {
          content: faker.lorem.paragraph(),
          authorId: user.id,
          createdAt: faker.date.recent({ days: 30 }),
        },
      });
      posts.push(post);
    }
  }

  // Create follows
  for (const user of users) {
    const others = users.filter(u => u.id !== user.id);
    const toFollow = faker.helpers.arrayElements(others, faker.number.int({ min: 2, max: 8 }));
    for (const target of toFollow) {
      try {
        await prisma.follow.create({
          data: {
            followerId: user.id,
            followingId: target.id,
            status: faker.helpers.arrayElement(['PENDING', 'ACCEPTED', 'ACCEPTED', 'ACCEPTED']),
          },
        });
      } catch (_) {}
    }
  }

  // Create likes
  for (const post of posts) {
    const likers = faker.helpers.arrayElements(users, faker.number.int({ min: 0, max: 8 }));
    for (const liker of likers) {
      try {
        await prisma.like.create({
          data: { userId: liker.id, postId: post.id },
        });
      } catch (_) {}
    }
  }

  // Create comments
  for (const post of posts) {
    const numComments = faker.number.int({ min: 0, max: 4 });
    for (let i = 0; i < numComments; i++) {
      const commenter = faker.helpers.arrayElement(users);
      await prisma.comment.create({
        data: {
          content: faker.lorem.sentence(),
          authorId: commenter.id,
          postId: post.id,
          createdAt: faker.date.recent({ days: 15 }),
        },
      });
    }
  }

  console.log(`✅ Seeded: ${users.length} users, ${posts.length} posts`);
  console.log('📧 Demo login: demo@odinbook.com / password123');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());