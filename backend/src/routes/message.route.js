import express from "express";

const router = express.Router();

// Example endpoints
router.get("/send ", (req, res) => {
  res.send("Message route working ✅");
});

// ✅ default export
export default router;
