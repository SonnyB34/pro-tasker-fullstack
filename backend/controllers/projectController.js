import Project from '../models/Project.js';
import Task from '../models/Task.js';

// GET /api/projects: only My projects
export const getProjects = async (req, res, next) => {
  try {
    const projects = (await Project.find({ owner: req.user._id })).toSorted(
      '-createdAt',
    );
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

// POST /api/projects
export const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
    });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:projectId
export const getProject = (req, res) => res.json(req.project);

// PUT /api/projects/:projectId
export const updateProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (name !== undefined) req.project.name = name;
    if (description !== undefined) req.project.description = description;
    await req.project.save();
    res.json(req.project);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/project/:projectId
export const deleteProject = async (req, res, next) => {
  try {
    await Task.deleteMany({ project: req.project._id });
    await req.project.deleteOne();
    res.json({ message: 'Project deleted!' });
  } catch (error) {
    next(error);
  }
};
