require("dotenv").config();

const app = require("./app");
const { initDatabase } = require("./config/db");

const PORT = Number(process.env.PORT || 5001);

async function startServer() {
  try {
    await initDatabase();
    console.log("Database initialized.");
  } catch (error) {
    console.warn("Database initialization failed. Server will still start.");
    console.warn(error.message);
  }

  app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
  });
}

startServer();
