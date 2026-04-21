const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    user: req.user.id,
  });

  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task.user.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not Allowed!" });
  }

  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(updated);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task.user.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not Allowed!" });
  }

  await task.deleteOne();
  res.json({ message: "Deleted!" });
};
