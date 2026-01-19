const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "T@run123",
  database: "CICD"
});

db.connect((err) => {
  if (err) {
    console.log("DB Error ❌");
  } else {
    console.log("MySQL Connected ✅");
  }
});

module.exports = db;
