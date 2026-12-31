import { adminGuard } from '../../middleware/adminGuard';
import express from 'express';
import { authGuard } from '../../middleware/authGuard';
import subcategoryChildController from './subcategoryChild.controller';

const routes = express.Router();


routes.post('/', authGuard, adminGuard, subcategoryChildController.createSubcategoryChild);


export const subCategoryChildRoutes = routes;