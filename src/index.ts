import express from "express";
import dotenv from "dotenv";
import { collectionName, DBCreate, DBDelete, DBGet } from "./db/db";

// Load environment variables from .env file
dotenv.config();


const default_collection: collectionName = "your_collection1";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Define a basic route
app.get("/", (_, res) => {
  res.json({ online: true });
});

/**
 * Endpoint, allows you pass param "name" (e.g.: `http://localhost:3000/create?name=hi`)
 *
 * Creates item
 * ```json
 * {
 *    "name": "hi"
 * }
 * ```
 * in specified collection
 */
app.get("/create", async (req, res) => {
  const name = req.query.name as string;

  if (!name) {
    return res.status(400).json({ error: "Name query parameter is required" });
  }

  await DBCreate(default_collection, {
    name: name,
  });
  res.json({
    message: `Item created with name: ${name}`,
    collection: default_collection,
  });
});

// http://localhost:3000/get_all
app.get("/get_all", async (_, res) => {
  const items = await DBGet(default_collection);
  res.send(items);
});

// http://localhost:3000/delete_all
app.get("/delete_all", async (_, res) => {
  await DBDelete(default_collection);
  res.send({ success: true });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
