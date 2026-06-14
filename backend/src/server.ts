import { app } from "./app";
import { env } from "./config/env";
import { ensureDatabaseReady } from "./db/pool";

async function bootstrap() {
  try {
    await ensureDatabaseReady();
    console.log("PostgreSQL connection ready.");
  } catch (error) {
    console.warn("PostgreSQL is not reachable yet. API will still start.");
    console.warn(error);
  }

  app.listen(env.port, () => {
    console.log(`Backend listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
