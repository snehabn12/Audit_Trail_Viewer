require('dotenv').config({ path: './backend/.env' });
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Audit Trail Viewer Backend is Running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Server is working properly"
    });
});

// Get all audit logs
app.get("/api/logs", (req, res) => {
    db.query(
        "SELECT * FROM audit_logs ORDER BY created_at DESC",
        (err, results) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json(results);
        }
    );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
