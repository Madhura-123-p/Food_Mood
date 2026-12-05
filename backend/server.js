
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const pool = require("./db");

const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");
const initializeAuthDatabase = require("./database/initAuth");

const authenticateToken = require("./middleware/authMiddleware");
const authorizeRole = require("./middleware/roleMiddleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://food-mood-five.vercel.app"
  ]
}));


app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Food_Mood API"
  });
});

// Get all recipes - Admin and User
app.get(
  "/api/recipes",
  authenticateToken,
  authorizeRole("admin", "user"),
  async (req, res, next) => {
    try {
      const result = await pool.query(
        "SELECT * FROM recipes ORDER BY id ASC"
      );

      res.status(200).json(result.rows);

    } catch (error) {
      next(error);
    }
  }
);

// Get one recipe - Admin and User
app.get(
  "/api/recipes/:id",
  authenticateToken,
  authorizeRole("admin", "user"),
  async (req, res, next) => {
    try {
      const result = await pool.query(
        "SELECT * FROM recipes WHERE id = $1",
        [req.params.id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "Recipe not found."
        });
      }

      res.status(200).json(result.rows[0]);

    } catch (error) {
      next(error);
    }
  }
);

// Add recipe - Admin only
app.post(
  "/api/recipes",
  authenticateToken,
  authorizeRole("admin"),
  async (req, res, next) => {
    try {
      const {
        title,
        description,
        mood,
        prep_time,
        ingredients,
        instructions,
        image_url
      } = req.body || {};

      const validMoods = [
        "Comfort",
        "Happy",
        "Energetic",
        "Relaxed"
      ];

      if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        !validMoods.includes(mood) ||
        !Number.isInteger(Number(prep_time)) ||
        Number(prep_time) <= 0 ||
        !Array.isArray(ingredients) ||
        !Array.isArray(instructions)
      ) {
        return res.status(400).json({
          message: "Please provide valid recipe details."
        });
      }

      const result = await pool.query(
        `INSERT INTO recipes
          (title, description, mood, prep_time,
           ingredients, instructions, image_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [
          title.trim(),
          description.trim(),
          mood,
          Number(prep_time),
          JSON.stringify(ingredients),
          JSON.stringify(instructions),
          image_url || ""
        ]
      );

      res.status(201).json({
        message: "Recipe added successfully.",
        data: result.rows[0]
      });

    } catch (error) {
      next(error);
    }
  }
);

// Update recipe - Admin only
app.put(
  "/api/recipes/:id",
  authenticateToken,
  authorizeRole("admin"),
  async (req, res, next) => {
    try {
      const {
        title,
        description,
        mood,
        prep_time,
        ingredients,
        instructions,
        image_url
      } = req.body || {};

      const validMoods = [
        "Comfort",
        "Happy",
        "Energetic",
        "Relaxed"
      ];

      if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        !validMoods.includes(mood) ||
        !Number.isInteger(Number(prep_time)) ||
        Number(prep_time) <= 0 ||
        !Array.isArray(ingredients) ||
        !Array.isArray(instructions)
      ) {
        return res.status(400).json({
          message: "Please provide valid recipe details."
        });
      }

      const result = await pool.query(
        `UPDATE recipes
         SET title = $1,
             description = $2,
             mood = $3,
             prep_time = $4,
             ingredients = $5,
             instructions = $6,
             image_url = $7
         WHERE id = $8
         RETURNING *`,
        [
          title.trim(),
          description.trim(),
          mood,
          Number(prep_time),
          JSON.stringify(ingredients),
          JSON.stringify(instructions),
          image_url || "",
          req.params.id
        ]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "Recipe not found."
        });
      }

      res.status(200).json({
        message: "Recipe updated successfully.",
        data: result.rows[0]
      });

    } catch (error) {
      next(error);
    }
  }
);

// Delete recipe - Admin only
app.delete(
  "/api/recipes/:id",
  authenticateToken,
  authorizeRole("admin"),
  async (req, res, next) => {
    try {
      const result = await pool.query(
        "DELETE FROM recipes WHERE id = $1 RETURNING id",
        [req.params.id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "Recipe not found."
        });
      }

      res.status(200).json({
        message: "Recipe deleted successfully."
      });

    } catch (error) {
      next(error);
    }
  }
);

// General error handler
app.use((error, req, res, next) => {
  console.error("API error:", error.message);

  res.status(500).json({
    message: "Internal server error."
  });
});

// Start server after database initialization
async function startServer() {
  try {

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    await pool.query("SELECT 1");

    console.log("PostgreSQL connected successfully.");

    await initializeAuthDatabase();

    app.listen(PORT, () => {
      console.log(
        `Food_Mood API running at http://localhost:${PORT}`
      );
    });

  } catch (error) {

    console.error("Server startup failed:", error.message);

  }
}

startServer();
