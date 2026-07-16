const Water = require("../models/Water");

// Get today's water data
const getWater = async (req, res) => {
  try {
    const today = new Date().toDateString();

    let water = await Water.findOne({
      user: req.user.id,
    });

    if (!water) {
      water = await Water.create({
        user: req.user.id,
      });
    }

    res.json(water);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add water
const addWater = async (req, res) => {
  try {
    const { amount } = req.body;

    const water = await Water.findOne({ user: req.user.id });

    water.consumed += amount;

    await water.save();

    res.json(water);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reset water intake
const resetWater = async (req, res) => {
  try {
    const water = await Water.findOne({ user: req.user.id });

    water.consumed = 0;

    await water.save();

    res.json(water);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWater,
  addWater,
  resetWater,
};