
const pool = require("../db");
const bcrypt = require("bcryptjs");

async function initializeAuthDatabase() {

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('admin', 'user')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const defaultUsers = [
    {
      name: "Administrator",
      email: "admin@foodmood.com",
      password: "pass@123",
      role: "admin"
    },
    {
      name: "Student",
      email: "student@foodmood.com",
      password: "pass@123",
      role: "user"
    }
  ];

  for (const user of defaultUsers) {

    const hashedPassword = await bcrypt.hash(
      user.password,
      12
    );

    await pool.query(
      `INSERT INTO users (name, email, password, role)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (email) DO NOTHING`,
      [
        user.name,
        user.email,
        hashedPassword,
        user.role
      ]
    );
  }

  console.log("Users table checked successfully.");
  console.log("Default accounts checked or created.");
}

module.exports = initializeAuthDatabase;
