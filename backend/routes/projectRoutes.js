import express from 'express';
import {
  getProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protect, loadOwnedProject } from '../utils/auth.js';
import taskRoutes from './taskRoutes.js';

const router = express.Router();

router.use(protect); // every route needds a login

router.route('/').get(getProjects).post(createProject);

router
  .route('/:projectId')
  .get(loadOwnedProject, getProject)
  .put(loadOwnedProject, updateProject)
  .delete(loadOwnedProject, deleteProject);

router.use('/:projectId/tasks', loadOwnedProject, taskRoutes);

export default router;
