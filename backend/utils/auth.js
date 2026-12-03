import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Project from '../models/Project.js';

// logged in?
export const protect = async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, no token!' });
  }

  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Throws if fake or expired
    const user = await User.findById(decoded.id);
    if (!user)
      return res.status(401).json({ message: 'User no longer exists!' });

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not Authorized, token invalid!' });
  }
};

// is this your project
export const loadedOwnedProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project)
      return res.status(404).json({ message: 'Project was not found!' });
    if (!project.owner.equals(req.user._id)) {
      return res.status(403).json({ message: 'You do not own this project!' });
    }

    req.project = project;
    next();
  } catch (error) {
    next(error);
  }
};
