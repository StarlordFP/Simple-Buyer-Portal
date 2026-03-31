const knex = require("knex");
const path = require("path");

const db = knex({
  client: "better-sqlite3",
  connection: {
    filename: path.join(__dirname, "portal.db"),
  },
  useNullAsDefault: true,
});

module.exports = db;
