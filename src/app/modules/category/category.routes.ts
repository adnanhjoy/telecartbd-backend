import { adminGuard } from '../../middleware/adminGuard';
import express from 'express';
import categoryController from './category.controller';
import { authGuard } from '../../middleware/authGuard';

const routes = express.Router();

routes.post('/', authGuard, adminGuard, categoryController.createCategory);

routes.get('/', categoryController.getAllCategory);

routes.get('/:id', categoryController.getSingleCategory);

routes.put('/:id', authGuard, adminGuard, categoryController.updateCategory);

routes.delete('/:id', authGuard, adminGuard, categoryController.deleteCategory)

export const categoryRoutes = routes;