const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET All Tasks
router.get("/tasks", (req, res) => {
    db.query("SELECT * FROM tasks", (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});

// POST New Task
router.post("/tasks", (req, res) => {

    const { title, description, status } = req.body;

    const sql =
        "INSERT INTO tasks(title, description, status) VALUES(?,?,?)";

    db.query(sql, [title, description, status], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Task Added Successfully"
        });

    });

});



// DELETE Task
router.delete("/tasks/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM tasks WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Task Deleted Successfully"
            });

        }
    );

});

// UPDATE Task
router.put("/tasks/:id", (req, res) => {

    const id = req.params.id;
    const { title, description, status } = req.body;

    const sql = `
        UPDATE tasks
        SET title = ?, description = ?, status = ?
        WHERE id = ?
    `;

    db.query(sql, [title, description, status, id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Task Updated Successfully"
        });

    });

});

module.exports = router;