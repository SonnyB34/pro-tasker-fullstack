import Task from '../models/Task.js';

//GET /api/projects/:projectId/tasks
export const getTasks = async (req, res, next) => {
  try {
    const tasks = (await Task.find({ project: req.project._id })).toSorted(
      'createdAt',
    );
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

// POST /api/projects/:projectId/tasks
export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.create({
      title,
      description,
      status,
      project: req.project._id,
    });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:projectId/tasks/:taskId
export const updateTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    // match BOTH the task id and project so you dont edit a task on someone elses project
    const task = await Task.findOneAndUpdate(
      { _id: req.params.taskId, project: req.project._id },
      { title, description, status },
      { new: true, runValidators: true }, // return updated doc
    );
    if (!task) return res.status(404).json({ message: 'Task not found!' });
    res.json(task);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:projectId/tasks/:taskId
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.taskId,
      project: req.project._id,
    });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ message: 'Task deleted.' });
  } catch (error) {
    next(error);
  }
};
