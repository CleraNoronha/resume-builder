const express = require("express");
const router = express.Router();
const Resume = require("../models/Resume");

// Create or update resume
router.post("/", async (req, res) => {
  try {
    const { userId, resumeData } = req.body;
    let resume = await Resume.findOne({ userId });
    
    if (resume) {
      resume = await Resume.findOneAndUpdate(
        { userId },
        { resumeData },
        { new: true }
      );
    } else {
      resume = await Resume.create({ userId, resumeData });
    }
    
    res.json({ message: "Resume saved successfully", resume });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get resume by userId
router.get("/:userId", async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.params.userId });
    if (!resume) return res.status(404).json({ error: "Resume not found" });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
