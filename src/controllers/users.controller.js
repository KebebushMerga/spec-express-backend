let users = [];
let idCounter = 1;

// GET /users
exports.getAllUsers = (req, res) => {
  res.json(users);
};

// GET /users/:id
exports.getUserById = (req, res, next) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// POST /users
exports.createUser = (req, res) => {
  const { name, email } = req.body;

  // Validation
  if (!name) {
    return res.status(400).json({ message: "Name required" });
  }

  const newUser = {
    id: idCounter++,
    name,
    email,
  };

  users.push(newUser);

  res.status(201).json(newUser);
};

// PUT /users/:id
exports.updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name required" });
  }

  user.name = name;
  user.email = email;

  res.json(user);
};

// DELETE /users/:id
exports.deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.json({ message: "User deleted successfully" });
};
