const fs = require("fs");
const path = require("path");
const db = require("./db");

const seed = fs.readFileSync(
  path.join(__dirname, "seed.sql"),
  "utf8"
);

db.exec(seed, (error) => {
  if (error) {
    console.error("Data insertion failed:", error.message);
  } else {
    console.log("Categories and 15 Products added successfully!");
  }

  db.close();
});