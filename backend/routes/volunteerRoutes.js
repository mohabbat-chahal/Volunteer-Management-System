const express = require("express");
const router = express.Router();

const Volunteer = require("../models/Volunteer");

// Add Volunteer
router.post("/", async (req, res) => {
  try {
    const volunteer = await Volunteer.create(req.body);

    res.status(201).json(volunteer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get All Volunteers
router.get("/", async (req, res) => {
  try {
    const volunteers = await Volunteer.find();

    res.json(volunteers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    await Volunteer.findByIdAndDelete(req.params.id);

    res.json({
      message: "Volunteer Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;