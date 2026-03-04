const express = require("express");
const usersRoutes = require("./routes/users.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/users", usersRoutes);

// Error handler
app.use(errorMiddleware);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
