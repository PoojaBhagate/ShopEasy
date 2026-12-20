const db = require("./db");

db.all(
  "SELECT id, name, email, role FROM users",
  [],
  (error, users) => {
    if (error) {
      console.log("Error:", error.message);
    } else {
      console.log("Registered Users:");
      console.table(users);
    }

    db.close();
  }
);