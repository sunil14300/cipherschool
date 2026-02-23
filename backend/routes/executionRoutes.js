const express = require("express");
const router = express.Router();
const pool = require("../db/postgres");
const { v4: uuidv4 } = require("uuid");

router.post("/", async (req, res) => {
  const { sql, assignmentId } = req.body;

  const cleanedQuery = sql.trim().toLowerCase();

  if (!cleanedQuery.startsWith("select")) {
    return res.status(400).json({
      error: "Only SELECT queries allowed",
    });
  }

  const client = await pool.connect();
  const schemaName = `workspace_${uuidv4().replace(/-/g, "")}`;

  try {
    await client.query("BEGIN");

    // 1️⃣ Create new schema
    await client.query(`CREATE SCHEMA ${schemaName}`);

    // 2️⃣ Set search path
    await client.query(`SET search_path TO ${schemaName}`);

    // 3️⃣ Create sample tables (Hardcoded for now)
    await client.query(`
      CREATE TABLE users (
        id INTEGER,
        name TEXT,
        age INTEGER
      )
    `);

    // 4️⃣ Insert sample data
    await client.query(`
      INSERT INTO users VALUES
      (1, 'John', 25),
      (2, 'Alice', 35),
      (3, 'Bob', 40)
    `);

    // 5️⃣ Execute user query
    const result = await client.query(sql);

    await client.query("ROLLBACK"); // Important! Cleanup everything

    res.json(result.rows);

  } catch (err) {
    await client.query("ROLLBACK");
    res.status(400).json({ error: err.message });
  } finally {
    client.release();
  }
});

module.exports = router;