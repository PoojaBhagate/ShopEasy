const db = require("./db");

const email = "pooja@gmail.com";

db.run(
  "UPDATE users SET role = ? WHERE email = ?",
  ["admin", email],
  function (error) {
    if (error) {
      console.log("Error:", error.message);
    } else {
      console.log("Admin role updated:", this.changes);
    }

    db.close();
  }
);