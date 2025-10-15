import { db } from "./index";
import { usersTable } from "./schema";

async function main() {
  // Clear users table before seeding (dev only)
  await db.delete(usersTable);

  await db.insert(usersTable).values([
    { name: "Alice", age: 30, email: "alice@example.com" },
    { name: "Bob", age: 25, email: "bob@example.com" }
  ]);
  console.log("Seed data inserted.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
