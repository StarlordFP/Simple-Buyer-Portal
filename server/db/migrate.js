const db = require("./db");

async function migrate() {
  // Users table
  const hasUsers = await db.schema.hasTable("users");
  if (!hasUsers) {
    await db.schema.createTable("users", (t) => {
      t.increments("id").primary();
      t.string("name").notNullable();
      t.string("email").notNullable().unique();
      t.string("password_hash").notNullable();
      t.string("role").notNullable().defaultTo("buyer");
      t.timestamps(true, true);
    });
    console.log("✓ users table created");
  }

  // Properties table
  const hasProps = await db.schema.hasTable("properties");
  if (!hasProps) {
    await db.schema.createTable("properties", (t) => {
      t.increments("id").primary();
      t.string("title").notNullable();
      t.string("location").notNullable();
      t.decimal("price", 12, 2).notNullable();
      t.integer("bedrooms").notNullable();
      t.integer("bathrooms").notNullable();
      t.integer("sqft").notNullable();
      t.string("type").notNullable(); // apartment, house, etc.
      t.string("image_url");
      t.timestamps(true, true);
    });
    console.log("✓ properties table created");
  }

  // Favourites table (join table)
  const hasFavs = await db.schema.hasTable("favourites");
  if (!hasFavs) {
    await db.schema.createTable("favourites", (t) => {
      t.increments("id").primary();
      t.integer("user_id").notNullable().references("id").inTable("users").onDelete("CASCADE");
      t.integer("property_id").notNullable().references("id").inTable("properties").onDelete("CASCADE");
      t.timestamp("created_at").defaultTo(db.fn.now());
      t.unique(["user_id", "property_id"]);
    });
    console.log("✓ favourites table created");
  }

  console.log("✓ Migration complete");
  process.exit(0);
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
