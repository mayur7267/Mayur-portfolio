import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Determine the correct static path for different environments
  let staticPath: string;

  if (process.env.NODE_ENV === "production") {
    // Try multiple possible production paths for Vercel/deployment flexibility
    const possiblePaths = [
      path.resolve(__dirname, "public"),
      path.resolve(__dirname, "..", "public"),
      path.resolve(__dirname, "..", "dist", "public"),
      path.join(process.cwd(), "public"),
      path.join(process.cwd(), "dist", "public"),
    ];

    // Find the first path that exists
    staticPath = possiblePaths.find(p => existsSync(p)) || possiblePaths[0];
    console.log(`[Server] Production static path: ${staticPath}`);
    console.log(`[Server] Path exists: ${existsSync(staticPath)}`);
  } else {
    // Development: use the dist/public path
    staticPath = path.resolve(__dirname, "..", "dist", "public");
    console.log(`[Server] Development static path: ${staticPath}`);
  }

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    const indexPath = path.join(staticPath, "index.html");
    res.sendFile(indexPath, (err) => {
      if (err) {
        console.error("[Server] Error serving index.html:", err.message);
        res.status(500).send("Error loading application");
      }
    });
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`[Server] Running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);