const userModel = require('../models/userModel');

async function getProfile(req, res) {
  const user = req.user;
  res.json({ id: user.id, name: user.name, email: user.email });
}

async function listUsers(req, res) {
  const users = await userModel.getUsers();
  res.json(users.map(user => ({ id: user.id, name: user.name, email: user.email })));
}

module.exports = { getProfile, listUsers };
