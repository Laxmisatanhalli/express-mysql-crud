require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());


const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
 
db.connect((err) => {
    if (err) {
        console.log("Connection failed:", err);
    } else {
        console.log("MySQL Connected!");
    }
});

// --- GET ALL USERS ---
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// --- GET ONE USER ---
app.get("/users/:id", (req, res) => {
    const id = req.params.id;
    db.query("SELECT * FROM users WHERE id = ?", [id], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results[0]);
    });
});

// --- CREATE USER ---
app.post("/users", (req, res) => {
    const { name, email } = req.body;
    db.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User created!", id: results.insertId });
    });
});

// --- UPDATE USER ---
app.put("/users/:id", (req, res) => {
    const id = req.params.id;
    const { name, email } = req.body;
    db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User updated!" });
    });
});

// --- DELETE USER ---
app.delete("/users/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM users WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User deleted!" });
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});