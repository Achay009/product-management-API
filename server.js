import app from "./src/app.js";

// Importing from models/index.js (rather than config/sequelize.js) makes sure
// every model and every relationship is set up before the server starts.
import { sequelize } from "./src/models/index.js";

// the port number the app will listen on
const PORT = 3000;

// Talk to the database FIRST. If it is unreachable there is no point starting
// the server - every request would just fail one by one. Better to stop here
// with a clear message.
try {
    await sequelize.authenticate();
    console.log("✅ Connected to PostgreSQL!");

  // start the server
    app.listen(PORT, () => {
        console.log(`Server is running on Port ${PORT}`);
    });
} catch (error) {
  // Sequelize wraps the real problem, and its own .message is often empty.
  // error.original is the underlying error from the Postgres driver, which is
  // the one that actually tells you what went wrong.
    const reason = error.original?.message || error.message || error.name;

    console.error(`❌ Database connection failed: ${reason}`);
    console.error("   Is Postgres running? Check the DB_ values in your .env.");
    process.exit(1); // exit with a non-zero code = "this program failed"
}
