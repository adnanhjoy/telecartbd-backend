import { adminGuard } from '../../middleware/adminGuard';
import express from "express";
import subcategoryController from "./subcategory.controller";
import { authGuard } from "../../middleware/authGuard";

const routes = express.Router();

routes.post('/', authGuard, adminGuard, subcategoryController.createSubcategory);

routes.get('/', subcategoryController.getAllSubcategory);

routes.get('/:id', subcategoryController.getSingleSubcategory);

routes.put('/:id', authGuard, adminGuard, subcategoryController.updateSubcategory);

routes.delete('/:id', authGuard, adminGuard, subcategoryController.deleteSubcategory);

export const subCategoryRoutes = routes;