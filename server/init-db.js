const fs = require("fs");
const path = require("path");
const db = require("./db");

const schema = fs.readFileSync(
  path.join(__dirname, "schema.sql"),
  "utf8"
);

db.exec(schema, (error) => {
  if (error) {
    console.error("Table creation failed:", error.message);
  } else {
    console.log("All ShopEasy tables created successfully!");
  }

  db.close();
});