const express = require("express");
const router = express.Router();

// Get all audit logs
router.get("/", async (req, res) => {
  try {
    const db = require("../db");

    const logs = await db.query(
      "SELECT * FROM audit_logs ORDER BY id DESC"
    );

    res.json(logs.rows);
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    res.status(500).json({
      message: "Failed to fetch audit logs"
    });
  }
});

module.exports = router;