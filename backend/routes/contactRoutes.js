
const express = require("express");
const router = express.Router();

const pool = require("../db");
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

// Submit a contact message - Public
router.post("/", async (req, res, next) => {
  try {
    const { name, email, message } = req.body || {};

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        message: "Please complete all contact fields."
      });
    }

    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, message, is_read, created_at`,
      [
        name.trim(),
        email.trim().toLowerCase(),
        message.trim()
      ]
    );

    res.status(201).json({
      message: "Your message has been sent successfully.",
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
});

// View all contact messages - Admin only
router.get(
  "/",
  authenticateToken,
  authorizeRole("admin"),
  async (req, res, next) => {
    try {
      const result = await pool.query(
        "SELECT * FROM contact_messages ORDER BY created_at DESC"
      );

      res.status(200).json(result.rows);
    } catch (error) {
      next(error);
    }
  }
);

// Mark a message as read - Admin only
router.patch(
  "/:id/read",
  authenticateToken,
  authorizeRole("admin"),
  async (req, res, next) => {
    try {
      const result = await pool.query(
        `UPDATE contact_messages
         SET is_read = TRUE
         WHERE id = $1
         RETURNING *`,
        [req.params.id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "Contact message not found."
        });
      }

      res.status(200).json({
        message: "Message marked as read.",
        data: result.rows[0]
      });
    } catch (error) {
      next(error);
    }
  }
);

// Delete a message - Admin only
router.delete(
  "/:id",
  authenticateToken,
  authorizeRole("admin"),
  async (req, res, next) => {
    try {
      const result = await pool.query(
        "DELETE FROM contact_messages WHERE id = $1 RETURNING id"
      , [req.params.id]);

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "Contact message not found."
        });
      }

      res.status(200).json({
        message: "Contact message deleted successfully."
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
