require("dotenv").config();
require("./db/mongo");

const Assignment = require("./models/Assignment");

async function seed() {
  await Assignment.deleteMany(); // optional: clear old data

  await Assignment.create({
    title: "Find Users Above 30",
    description: "Select users whose age is greater than 30",
    difficulty: "Easy",
    question: "Write a SQL query to find all users with age greater than 30.",
    sampleTables: [
      {
        tableName: "users",
        columns: [
          { columnName: "id", dataType: "INTEGER" },
          { columnName: "name", dataType: "TEXT" },
          { columnName: "age", dataType: "INTEGER" },
        ],
        rows: [
          { id: 1, name: "John", age: 25 },
          { id: 2, name: "Alice", age: 35 },
          { id: 3, name: "Bob", age: 40 },
        ],
      },
    ],
    expectedOutput: {
      type: "table",
      value: [
        { id: 2, name: "Alice", age: 35 },
        { id: 3, name: "Bob", age: 40 },
      ],
    },
  });

  console.log("Data seeded");
  process.exit();
}

seed();