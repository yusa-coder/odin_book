const profileService = require('../services/profile.service');

const getProfile = async (req, res, next) => {
  try {
    const profile = await profileService.getProfile(req.user.id);
    res.json(profile);
  } catch (err) { next(err); }
};

const updateProfile = async (req, res, next) => {
  try {
    const { displayName, bio, location, website } = req.body;
    const profile = await profileService.updateProfile(req.user.id, { displayName, bio, location, website });
    res.json(profile);
  } catch (err) { next(err); }
};

const uploadAvatar = async (req, res, next) => {
  try {
    const { avatarUrl } = req.body;
    if (!avatarUrl) return res.status(400).json({ message: 'No avatar provided' });
    const profile = await profileService.updateAvatar(req.user.id, avatarUrl);
    res.json(profile);
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile, uploadAvatar };