const Reminder = require("../models/Reminder");

exports.getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({
      user: req.user.id,
    }).sort({ reminderTime: 1 });

    res.json(reminders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addReminder = async (req, res) => {
  try {
    console.log(req.user);
    console.log(req.body);

    const reminder = await Reminder.create({
      user: req.user.id,
      title: req.body.title,
      reminderTime: req.body.reminderTime,
    });

    res.status(201).json(reminder);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

exports.deleteReminder = async (req, res) => {
  try {
    await Reminder.findByIdAndDelete(req.params.id);

    res.json({
      message: "Reminder Deleted",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};