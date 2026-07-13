const path = require('path');
const fs = require('fs').promises;

const dataFile = path.join(__dirname, '..', 'data', 'users.json');

async function readUsersFile() {
  try {
    const content = await fs.readFile(dataFile, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function writeUsersFile(users) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(users, null, 2), 'utf8');
}

async function getUsers() {
  return await readUsersFile();
}

async function findUserByEmail(email) {
  const users = await readUsersFile();
  return users.find(user => user.email === email);
}

async function findUserById(id) {
  const users = await readUsersFile();
  return users.find(user => user.id === id);
}

async function createUser({ name, email, password }) {
  const users = await readUsersFile();
  const newUser = {
    id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  await writeUsersFile(users);
  return newUser;
}

module.exports = { getUsers, findUserByEmail, findUserById, createUser };
