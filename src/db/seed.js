import { db } from "./index.js";
import { usersTable } from "./schema.js";

async function seed() {
  // Insert sample users
  await db.insert(usersTable).values([
    { name: "Alice", age: 30, email: "alice@example.com" },
    { name: "Bob", age: 25, email: "bob@example.com" }
  ]);
  console.log("Seed data inserted.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
