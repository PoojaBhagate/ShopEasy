require("dotenv").config();

console.log("JWT secret loaded:", Boolean(process.env.JWT_SECRET));
console.log("JWT secret length:", process.env.JWT_SECRET?.length || 0);