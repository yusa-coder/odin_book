const prisma = require('../config/db');
const { hashPassword, comparePassword } = require('../utils/hash');
const { signToken } = require('../utils/jwt');

const formatUser = (user) => ({
  id: user.id,
  email: user.email,
  username: user.username,
  isGuest: user.isGuest,
  profile: user.profile,
});

const register = async ({ email, username, password }) => {
  const existing = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }] },
  });
  if (existing) {
    throw Object.assign(new Error('Email or username already taken'), { status: 409 });
  }

  const hashed = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      username,
      password: hashed,
      profile: {
        create: {
          displayName: username,
          avatarUrl: null,
        },
      },
    },
    include: { profile: true },
  });

  const token = signToken(user.id);
  return { token, user: formatUser(user) };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { profile: true },
  });

  if (!user || !user.password) {
    throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  }

  const valid = await comparePassword(password, user.password);
  if (!valid) {
    throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  }

  const token = signToken(user.id);
  return { token, user: formatUser(user) };
};

const guestLogin = async () => {
  const ts = Date.now();
  const username = `guest_${ts}`;
  const email = `${username}@guest.odinbook.com`;

  const user = await prisma.user.create({
    data: {
      email,
      username,
      isGuest: true,
      profile: {
        create: {
          displayName: 'Guest User',
          avatarUrl: null,
        },
      },
    },
    include: { profile: true },
  });

  const token = signToken(user.id);
  return { token, user: formatUser(user) };
};

module.exports = { register, login, guestLogin };