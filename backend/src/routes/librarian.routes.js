import express from "express";

console.log("í´„ Loading librarian routes...");

const router = express.Router();

console.log("âž• Adding /test route...");
router.get("/test", (req, res) => {
    console.log("âœ… Test route called!");
    res.json({ message: "Librarian route is working!" });
});

router.get("/", (req, res) => {
    console.log("í³‹ GET all librarians called");
    res.json({ message: "GET all librarians endpoint" });
});

router.post("/", (req, res) => {
    console.log("í³¨ POST received:", req.body);
    res.json({
        success: true,
        message: "POST received",
        data: req.body
    });
});

console.log("âœ… Librarian routes loaded successfully!");

export default router;
