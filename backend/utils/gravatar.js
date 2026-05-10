// utils/gravatar.js
const crypto = require('crypto');

const getGravatarUrl = (email, size = 200) => {
  const hash = crypto.createHash('md5').update(email.trim().toLowerCase()).digest('hex');
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon`;
};

module.exports = { getGravatarUrl };