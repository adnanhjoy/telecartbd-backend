import { adminGuard, selfOrAdminGuard } from '../../middleware/adminGuard';
import { authGuard } from "../../middleware/authGuard";
import express from 'express';
import usersController from './users.controller';

const routes = express.Router();

routes.post('/signup', usersController.userCreate);
routes.get('/', authGuard, adminGuard, usersController.getAllUser);
routes.get('/:email', authGuard, selfOrAdminGuard, usersController.getSingleUser)

export const userRoutes = routes;