const express = require("express");
const router = express.Router();

const {
    addNote,
    getNotes,
    getSingleNote,
    editNote,
    removeNote
} = require("../controllers/noteController");

const {
    authenticate,
    authorize
} = require("../middleware/authMiddleware");

router.use(authenticate);

router.post("/", addNote);
router.get("/", getNotes);

// Admin-only example
router.get("/admin/access", authorize("admin"), (req, res) => {
    res.json({
        success: true,
        message: "Welcome Admin"
    });
});

router.get("/:id", getSingleNote);
router.put("/:id", editNote);
router.delete("/:id", removeNote);

module.exports = router;